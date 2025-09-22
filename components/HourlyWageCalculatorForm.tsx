
import React, { useState } from 'react';
import { calculateSalaryDetails, type SalaryCalculationResult } from '../logic/salaryCalculator';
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

const HourlyWageCalculatorForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [hourlyWage, setHourlyWage] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [dependents, setDependents] = useState('1');
  const [results, setResults] = useState<SalaryCalculationResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString()}원`;
  }

  const handleReset = () => {
    setHourlyWage('');
    setHoursPerWeek('40');
    setDependents('1');
    setResults(null);
    setError('');
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    setResultText('');
    setError('');

    try {
      const wageNum = parseFormattedNumber(hourlyWage);
      const hoursNum = parseFloat(hoursPerWeek);
      const dependentsNum = parseInt(dependents, 10);

      if (isNaN(wageNum) || wageNum <= 0 || isNaN(hoursNum) || hoursNum <= 0) {
        setError('유효한 시급과 근무시간을 입력해주세요.');
        return;
      }
      
      const avgWeeksPerMonth = 4.345;
      const monthlySalary = wageNum * hoursNum * avgWeeksPerMonth;
      const annualSalary = monthlySalary * 12;

      const calculatedResults = calculateSalaryDetails(annualSalary, dependentsNum);
      setResults(calculatedResults);

      const text = `시급 ${formatCurrency(wageNum)} (주 ${hoursNum}시간)의 월 예상 실수령액은 ${formatCurrency(calculatedResults.monthlyTakeHome)} 입니다.`;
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
            <label htmlFor="hourly-wage" className="block text-sm font-medium text-gray-700">
                시급
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
           <div className="relative">
            <CurrencyInput
              id="hourly-wage"
              value={hourlyWage}
              onChange={setHourlyWage}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-right pr-10"
              placeholder="예: 10,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
         <div>
          <label htmlFor="hours-per-week" className="block text-sm font-medium text-gray-700 mb-1">
            주당 근무시간
          </label>
          <input
            type="number"
            id="hours-per-week"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="dependents" className="block text-sm font-medium text-gray-700 mb-1">
            부양가족 수 (본인 포함)
          </label>
          <input
            type="number"
            id="dependents"
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            min="1"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
        >
          {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="text-center">
             <p className="text-gray-600">월 예상 실수령액</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.monthlyTakeHome)}</p>
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
                <span className="text-gray-500">월급 (세전)</span>
                <span className="font-medium">{formatCurrency(results.monthlySalary)}</span>
            </div>
            <hr/>
            <h4 className="font-bold text-center text-gray-600 pt-2">공제 내역</h4>
             <div className="flex justify-between text-sm text-red-600">
                <span >국민연금</span>
                <span>- {formatCurrency(results.nationalPension)}</span>
            </div>
             <div className="flex justify-between text-sm text-red-600">
                <span >건강보험</span>
                <span>- {formatCurrency(results.healthInsurance)}</span>
            </div>
             <div className="flex justify-between text-sm text-red-600">
                <span >장기요양</span>
                <span>- {formatCurrency(results.longTermCare)}</span>
            </div>
             <div className="flex justify-between text-sm text-red-600">
                <span >고용보험</span>
                <span>- {formatCurrency(results.employmentInsurance)}</span>
            </div>
            <div className="flex justify-between text-sm text-red-600">
                <span >소득세</span>
                <span>- {formatCurrency(results.incomeTax)}</span>
            </div>
            <div className="flex justify-between text-sm text-red-600">
                <span >지방소득세</span>
                <span>- {formatCurrency(results.localIncomeTax)}</span>
            </div>
            <hr/>
            <div className="flex justify-between font-bold">
                <span >총 공제액</span>
                <span className="text-red-600">- {formatCurrency(results.totalDeductions)}</span>
            </div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default HourlyWageCalculatorForm;