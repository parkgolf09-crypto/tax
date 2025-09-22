
import React, { useState } from 'react';
import { calculateEarnedIncomeTax, type EarnedIncomeTaxResult } from '../logic/earnedIncomeTaxCalculator';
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

const EarnedIncomeTaxCalculatorForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [annualSalary, setAnnualSalary] = useState('');
  const [dependents, setDependents] = useState('1');
  const [results, setResults] = useState<EarnedIncomeTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString()}원`;
  }
  
  const handleReset = () => {
    setAnnualSalary('');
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
      const salaryNum = parseFormattedNumber(annualSalary);
      const dependentsNum = parseInt(dependents, 10);

      if (isNaN(salaryNum) || salaryNum <= 0) {
        setError('유효한 연봉을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateEarnedIncomeTax(salaryNum, dependentsNum);
      setResults(calculatedResults);

      const text = `총 급여액 ${formatCurrency(salaryNum)}의 연간 예상 근로소득세는 ${formatCurrency(calculatedResults.annualTax)} 입니다.`;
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
            <label htmlFor="annual-salary-tax" className="block text-sm font-medium text-gray-700">
                총 급여액 (연봉, 비과세 제외)
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="annual-salary-tax"
              value={annualSalary}
              onChange={setAnnualSalary}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-right pr-10"
              placeholder="예: 50,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="dependents-tax" className="block text-sm font-medium text-gray-700 mb-1">
            부양가족 수 (본인 포함)
          </label>
          <input
            type="number"
            id="dependents-tax"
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
             <p className="text-gray-600">연간 예상 근로소득세</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.annualTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
                <span className="text-gray-500">과세표준</span>
                <span className="font-medium">{formatCurrency(results.taxBase)}</span>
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

export default EarnedIncomeTaxCalculatorForm;