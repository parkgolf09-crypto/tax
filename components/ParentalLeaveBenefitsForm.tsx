
import React, { useState } from 'react';
import { calculateParentalLeaveBenefits, type ParentalLeaveResult } from '../logic/parentalLeaveBenefits';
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

const ParentalLeaveBenefitsForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [ordinaryWage, setOrdinaryWage] = useState('');
  const [results, setResults] = useState<ParentalLeaveResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setOrdinaryWage('');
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
      const wageNum = parseFormattedNumber(ordinaryWage);
      if (isNaN(wageNum) || wageNum <= 0) {
        setError('유효한 통상임금을 입력해주세요.');
        return;
      }

      const calculatedResults = calculateParentalLeaveBenefits(wageNum);
      setResults(calculatedResults);
      const text = `월 통상임금 ${formatCurrency(wageNum)}의 예상 월 육아휴직급여는 1~3개월 ${formatCurrency(calculatedResults.monthlyBenefitFirst3Months)}, 4~12개월 ${formatCurrency(calculatedResults.monthlyBenefitAfter3Months)} 입니다.`;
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
            <label htmlFor="ordinary-wage-parental" className="block text-sm font-medium text-gray-700">
                월 통상임금
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="ordinary-wage-parental"
              value={ordinaryWage}
              onChange={setOrdinaryWage}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="예: 3,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 월 육아휴직급여 (12개월 기준)</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">1~3개월 (월)</span><span className="font-bold text-lg text-blue-600">{formatCurrency(results.monthlyBenefitFirst3Months)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">4~12개월 (월)</span><span className="font-bold text-lg text-blue-600">{formatCurrency(results.monthlyBenefitAfter3Months)}</span></div>
            <div className="flex justify-between border-t mt-2 pt-2"><span className="text-gray-500 font-bold">12개월 총 예상 수령액</span><span className="font-bold text-lg text-blue-600">{formatCurrency(results.totalBenefit12Months)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default ParentalLeaveBenefitsForm;