
import React, { useState } from 'react';
import { calculateHealthInsurance, type HealthInsuranceResult } from '../logic/healthInsuranceCalculator';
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

const HealthInsuranceForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [annualIncome, setAnnualIncome] = useState('');
  const [results, setResults] = useState<HealthInsuranceResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setAnnualIncome('');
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
      const incomeNum = parseFormattedNumber(annualIncome);

      if (isNaN(incomeNum) || incomeNum < 0) {
        setError('유효한 연간소득을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateHealthInsurance(incomeNum);
      setResults(calculatedResults);

      const text = `연간 종합소득 ${formatCurrency(incomeNum)}의 월 예상 건강보험료는 ${formatCurrency(calculatedResults.totalMonthlyPremium)} 입니다.`;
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
            <label htmlFor="annual-income-health" className="block text-sm font-medium text-gray-700">
                연간 종합소득금액
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="annual-income-health"
              value={annualIncome}
              onChange={setAnnualIncome}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="예: 40,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
           <p className="text-xs text-gray-500 mt-1">※ 소득 기준 간편계산이며, 재산/자동차 등은 미반영되어 실제와 다를 수 있습니다.</p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="text-center">
             <p className="text-gray-600">월 예상 건강보험료</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalMonthlyPremium)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
                <span className="text-gray-500">건강보험료</span>
                <span className="font-medium">{formatCurrency(results.healthPremium)}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-gray-500">장기요양보험료</span>
                <span className="font-medium">{formatCurrency(results.longTermCarePremium)}</span>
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

export default HealthInsuranceForm;