
import React, { useState } from 'react';
import { calculateSeverancePay, type SeverancePayResult, type SeverancePayInput } from '../logic/severanceCalculator';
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

const SeverancePayCalculatorForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const initialInputs = {
    startDate: '',
    endDate: '',
    last3MonthsSalaries: ['', '', ''],
    annualBonus: '',
    annualLeaveAllowance: '',
  };
  const [inputs, setInputs] = useState(initialInputs);
  const [results, setResults] = useState<SeverancePayResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setInputs(initialInputs);
    setResults(null);
    setError('');
    setResultText('');
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSalaryChange = (index: number, value: string) => {
    const newSalaries = [...inputs.last3MonthsSalaries];
    newSalaries[index] = value;
    setInputs(prev => ({ ...prev, last3MonthsSalaries: newSalaries }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    setResultText('');
    setError('');

    try {
      if (!inputs.startDate || !inputs.endDate) {
        setError('입사일과 퇴사일을 모두 입력해주세요.');
        return;
      }
      if (new Date(inputs.endDate) <= new Date(inputs.startDate)) {
        setError('퇴사일은 입사일보다 이후여야 합니다.');
        return;
      }

      const severanceInput: SeverancePayInput = {
        startDate: inputs.startDate,
        endDate: inputs.endDate,
        last3MonthsSalaries: inputs.last3MonthsSalaries.map(s => parseFormattedNumber(s)) as [number, number, number],
        annualBonus: parseFormattedNumber(inputs.annualBonus),
        annualLeaveAllowance: parseFormattedNumber(inputs.annualLeaveAllowance),
      };

      const calculatedResults = calculateSeverancePay(severanceInput);
      setResults(calculatedResults);

      const text = `총 재직일수 ${calculatedResults.daysOfEmployment}일에 대한 예상 퇴직금(세전)은 ${formatCurrency(calculatedResults.severancePay)} 입니다.`;
      setResultText(text);
    } catch (err) {
      setError('계산 중 오류가 발생했습니다. 입력값을 확인해주세요.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700">재직 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">입사일</label>
            <input type="date" id="startDate" name="startDate" value={inputs.startDate} onChange={handleDateChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">퇴사일</label>
            <input type="date" id="endDate" name="endDate" value={inputs.endDate} onChange={handleDateChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">퇴사 전 3개월 급여 (세전)</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[0, 1, 2].map(i => (
              <CurrencyInput key={i} name={`salary-${i}`} placeholder={`${i + 1}개월차 급여`} value={inputs.last3MonthsSalaries[i]} onChange={(val) => handleSalaryChange(i, val)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" />
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="annualBonus" className="block text-sm font-medium text-gray-700 mb-1">연간 상여금 총액 (세전)</label>
          <CurrencyInput id="annualBonus" name="annualBonus" value={inputs.annualBonus} onChange={(val) => setInputs(p => ({...p, annualBonus: val}))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" placeholder="예: 1,000,000" />
        </div>
        <div>
          <label htmlFor="annualLeaveAllowance" className="block text-sm font-medium text-gray-700 mb-1">연차수당 총액 (세전)</label>
          <CurrencyInput id="annualLeaveAllowance" name="annualLeaveAllowance" value={inputs.annualLeaveAllowance} onChange={(val) => setInputs(p => ({...p, annualLeaveAllowance: val}))} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" placeholder="퇴직 전 1년간 지급된 금액" />
          <p className="text-xs text-gray-500 mt-1">※ 퇴직으로 인해 발생한 미사용 연차수당은 여기에 포함합니다.</p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
           {results.severancePay > 0 ? (
            <>
              <div className="text-center">
                <p className="text-gray-600">예상 퇴직금 (세전)</p>
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.severancePay)}</p>
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">총 재직일수</span><span>{results.daysOfEmployment.toLocaleString()}일</span></div>
                <div className="flex justify-between"><span className="text-gray-500">1일 평균임금</span><span className="font-medium">{formatCurrency(results.averageDailyWage)}</span></div>
              </div>
            </>
           ) : (
             <div className="text-center">
                <p className="text-lg font-semibold text-gray-700">퇴직금 지급 대상이 아닙니다.</p>
                <p className="text-sm text-gray-500">재직일수가 365일 미만인 경우 퇴직금이 발생하지 않습니다.</p>
                <p className="text-sm text-gray-500">총 재직일수: {results.daysOfEmployment}일</p>
             </div>
           )}
           {resultText && <ShareResult resultText={resultText} />}
           <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
           <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default SeverancePayCalculatorForm;