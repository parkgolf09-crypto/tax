
import React, { useState } from 'react';
import { calculateSurtax, type SurtaxResult } from '../logic/comprehensiveIncomeTaxSurtaxCalculator';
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

const ComprehensiveIncomeTaxSurtaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [unpaidTax, setUnpaidTax] = useState('');
  const [daysOverdue, setDaysOverdue] = useState('');
  const [results, setResults] = useState<SurtaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setUnpaidTax('');
    setDaysOverdue('');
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
      const unpaidTaxNum = parseFormattedNumber(unpaidTax);
      const daysOverdueNum = parseInt(daysOverdue, 10);

      if (isNaN(unpaidTaxNum) || unpaidTaxNum <= 0) {
        setError('유효한 미납세액을 입력해주세요.');
        return;
      }
      if (isNaN(daysOverdueNum) || daysOverdueNum <= 0) {
        setError('유효한 경과일수를 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateSurtax({
        unpaidTax: unpaidTaxNum,
        daysOverdue: daysOverdueNum
      });
      setResults(calculatedResults);

      const text = `미납세액 ${formatCurrency(unpaidTaxNum)} (${daysOverdueNum}일 경과)의 예상 가산세 합계는 ${formatCurrency(calculatedResults.totalSurtax)} 입니다.`;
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
            <label htmlFor="unpaid-tax" className="block text-sm font-medium text-gray-700">
                미납세액
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="unpaid-tax"
              value={unpaidTax}
              onChange={setUnpaidTax}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="납부하지 않은 세금"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="days-overdue" className="block text-sm font-medium text-gray-700 mb-1">
            납부기한 경과일수
          </label>
          <div className="relative">
            <input
              type="number"
              id="days-overdue"
              value={daysOverdue}
              onChange={(e) => setDaysOverdue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="예: 30"
              required
            />
             <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">일</span>
          </div>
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
             <p className="text-gray-600">예상 가산세 합계</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalSurtax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <p className="text-xs text-center text-gray-500 pb-2">※ 일반 무신고 및 납부지연 기준이며, 실제와 다를 수 있습니다.</p>
            <div className="flex justify-between">
                <span className="text-gray-500">무신고 가산세 (미납세액의 20%)</span>
                <span className="font-medium">{formatCurrency(results.failureToFilePenalty)}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-gray-500">납부지연 가산세 (일 0.022%)</span>
                <span className="font-medium">{formatCurrency(results.underpaymentPenalty)}</span>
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

export default ComprehensiveIncomeTaxSurtaxForm;