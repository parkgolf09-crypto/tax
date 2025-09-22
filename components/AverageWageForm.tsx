
import React, { useState } from 'react';
import { calculateAverageWage } from '../logic/wageCalculators';
import ShareResult from './ShareResult';
import AdsensePlaceholder from './AdsensePlaceholder';
import NewsletterPlaceholder from './NewsletterPlaceholder';
import ResultPanel from './ResultPanel';
import CurrencyInput from './CurrencyInput';
import { parseFormattedNumber } from '../utils/format';

interface FormProps { 
    isAdminMode: boolean;
    adSlot: string;
}

const AverageWageForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
    const initialState = {
        salaries: ['', '', ''],
        days: ['', '', ''],
        bonus: '',
        annualLeave: '',
    };
    const [salaries, setSalaries] = useState(initialState.salaries);
    const [days, setDays] = useState(initialState.days);
    const [bonus, setBonus] = useState(initialState.bonus);
    const [annualLeave, setAnnualLeave] = useState(initialState.annualLeave);
    const [result, setResult] = useState<number | null>(null);
    const [resultText, setResultText] = useState('');
    const [loading, setLoading] = useState(false);

    const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

    const handleReset = () => {
        setSalaries(initialState.salaries);
        setDays(initialState.days);
        setBonus(initialState.bonus);
        setAnnualLeave(initialState.annualLeave);
        setResult(null);
        setResultText('');
    };
    
    const handleSalaryChange = (index: number, value: string) => {
        const newSalaries = [...salaries];
        newSalaries[index] = value;
        setSalaries(newSalaries);
    };

    const handleDaysChange = (index: number, value: string) => {
        const newDays = [...days];
        newDays[index] = value;
        setDays(newDays);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setResultText('');

        try {
            const numSalaries = salaries.map(s => parseFormattedNumber(s) || 0);
            const numDays = days.map(d => parseInt(d, 10) || 0);
            const numBonus = parseFormattedNumber(bonus) || 0;
            const numAnnualLeave = parseFormattedNumber(annualLeave) || 0;

            const avgWage = calculateAverageWage({
                last3MonthsSalaries: numSalaries as [number, number, number],
                daysInLast3Months: numDays as [number, number, number],
                annualBonus: numBonus,
                annualLeaveAllowance: numAnnualLeave
            });
            setResult(avgWage);
            setResultText(`1일 평균임금은 ${formatCurrency(avgWage)} 입니다.`);
        } catch(err) {
            setResult(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <p className="text-xs text-center text-gray-500">평균임금은 퇴직금, 실업급여, 휴업수당 등을 산정하는 기준이 됩니다.</p>
            <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex justify-between items-center">
                    <label className="block text-sm font-medium text-gray-700">퇴사 전 3개월 급여 및 기간</label>
                    <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
                </div>
                <div>
                    <div className="space-y-2">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="flex gap-2">
                                <CurrencyInput placeholder={`퇴사 직전 ${i + 1}개월차 급여`} value={salaries[i]} onChange={val => handleSalaryChange(i, val)} className="w-2/3 px-3 py-2 border border-gray-300 rounded-md text-right" />
                                <input type="number" placeholder={`${i + 1}개월차 일수 (예: 31)`} value={days[i]} onChange={e => handleDaysChange(i, e.target.value)} className="w-1/3 px-3 py-2 border border-gray-300 rounded-md" />
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <label htmlFor="bonus" className="block text-sm font-medium text-gray-700 mb-1">연간 상여금 총액</label>
                    <CurrencyInput id="bonus" value={bonus} onChange={setBonus} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" />
                </div>
                <div>
                    <label htmlFor="annual-leave" className="block text-sm font-medium text-gray-700 mb-1">연차수당</label>
                    <CurrencyInput id="annual-leave" value={annualLeave} onChange={setAnnualLeave} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
                    {loading ? '계산 중...' : '계산하기'}
                </button>
            </form>
            {result !== null && (
                <ResultPanel>
                    <div className="text-center">
                        <p className="text-gray-600">1일 평균임금</p>
                        <p className="text-2xl font-bold text-blue-600">{formatCurrency(result)}</p>
                    </div>
                    {resultText && <ShareResult resultText={resultText} />}
                    <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
                    <NewsletterPlaceholder isAdminMode={isAdminMode} />
                </ResultPanel>
            )}
        </div>
    );
};

export default AverageWageForm;