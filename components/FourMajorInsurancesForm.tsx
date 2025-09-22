
import React, { useState } from 'react';
import { calculateFourMajorInsurances, type FourMajorInsurancesResult } from '../logic/fourMajorInsurances';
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

const FourMajorInsurancesForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [monthlySalary, setMonthlySalary] = useState('');
  const [results, setResults] = useState<FourMajorInsurancesResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setMonthlySalary('');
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
      const salaryNum = parseFormattedNumber(monthlySalary);

      if (isNaN(salaryNum) || salaryNum <= 0) {
        setError('유효한 월급을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateFourMajorInsurances(salaryNum);
      setResults(calculatedResults);

      const text = `월급 ${formatCurrency(salaryNum)}의 4대보험 근로자 부담 합계는 ${formatCurrency(calculatedResults.totals.employee)} 입니다.`;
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
            <label htmlFor="monthly-salary-ins" className="block text-sm font-medium text-gray-700">
                월급 (세전, 비과세 제외)
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="monthly-salary-ins"
              value={monthlySalary}
              onChange={setMonthlySalary}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-right pr-10"
              placeholder="예: 3,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="grid grid-cols-3 text-center text-sm font-semibold border-b pb-2">
            <span>항목</span>
            <span>근로자 부담</span>
            <span>사업주 부담</span>
          </div>
          <div className="space-y-2 text-sm">
            {Object.entries(results.breakdown).map(([key, value]) => (
              <div key={key} className="grid grid-cols-3 text-center items-center">
                <span className="text-left text-gray-600">{value.label}</span>
                <span>{formatCurrency(value.employee)}</span>
                <span>{formatCurrency(value.employer)}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 text-center text-sm font-bold border-t pt-2 mt-2">
              <span className="text-left">합계</span>
              <span className="text-red-600">{formatCurrency(results.totals.employee)}</span>
              <span className="text-blue-600">{formatCurrency(results.totals.employer)}</span>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default FourMajorInsurancesForm;