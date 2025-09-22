
import React, { useState } from 'react';
import { calculateMaternityLeaveBenefits, type MaternityLeaveResult } from '../logic/maternityLeaveBenefits';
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

const MaternityLeaveBenefitsForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [ordinaryWage, setOrdinaryWage] = useState('');
  const [results, setResults] = useState<MaternityLeaveResult | null>(null);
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

      const calculatedResults = calculateMaternityLeaveBenefits(wageNum);
      setResults(calculatedResults);
      const text = `월 통상임금 ${formatCurrency(wageNum)}의 예상 출산휴가급여 총액은 ${formatCurrency(calculatedResults.totalBenefit)} 입니다.`;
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
            <label htmlFor="ordinary-wage-maternity" className="block text-sm font-medium text-gray-700">
                월 통상임금
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="ordinary-wage-maternity"
              value={ordinaryWage}
              onChange={setOrdinaryWage}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="예: 3,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">※ 통상임금은 기본급, 직무수당 등 정기적/일률적으로 지급되는 금액입니다.</p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 출산휴가급여 총액 (90일)</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalBenefit)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">최초 60일 (통상임금 100%)</span><span>{formatCurrency(results.first60DaysBenefit)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">이후 30일 (정부지원 상한 적용)</span><span>{formatCurrency(results.last30DaysBenefit)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default MaternityLeaveBenefitsForm;