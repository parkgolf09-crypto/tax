
import React, { useState } from 'react';
import { calculateLandCapitalGainsTax, type LandCapitalGainsTaxResult } from '../logic/landCapitalGainsTaxCalculator';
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

const LandCapitalGainsTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [transferPrice, setTransferPrice] = useState('');
  const [acquisitionPrice, setAcquisitionPrice] = useState('');
  const [otherExpenses, setOtherExpenses] = useState('');
  const [holdingYears, setHoldingYears] = useState('');
  const [results, setResults] = useState<LandCapitalGainsTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setTransferPrice('');
    setAcquisitionPrice('');
    setOtherExpenses('');
    setHoldingYears('');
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
      const transferNum = parseFormattedNumber(transferPrice);
      const acquisitionNum = parseFormattedNumber(acquisitionPrice);
      const expensesNum = parseFormattedNumber(otherExpenses) || 0;
      const yearsNum = parseFloat(holdingYears);

      if (isNaN(transferNum) || isNaN(acquisitionNum) || isNaN(yearsNum) || yearsNum < 0) {
        setError('모든 필수 값을 정확히 입력해주세요.');
        return;
      }
      if (transferNum < acquisitionNum + expensesNum) {
        setError('양도가액은 취득가액과 경비의 합보다 커야 합니다.');
        return;
      }
      
      const calculatedResults = calculateLandCapitalGainsTax({
        transferPrice: transferNum,
        acquisitionPrice: acquisitionNum,
        otherExpenses: expensesNum,
        holdingYears: yearsNum,
      });
      setResults(calculatedResults);

      const text = `토지 양도차익 ${formatCurrency(calculatedResults.transferGain)} (${yearsNum}년 보유)에 대한 예상 양도소득세는 ${formatCurrency(calculatedResults.totalTax)} 입니다.`;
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
            <label htmlFor="land-transfer-price" className="block text-sm font-medium text-gray-700">토지 양도가액</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
           <div className="relative">
            <CurrencyInput id="land-transfer-price" value={transferPrice} onChange={setTransferPrice} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" required />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
           </div>
        </div>
        <div>
          <label htmlFor="land-acquisition-price" className="block text-sm font-medium text-gray-700 mb-1">취득가액</label>
          <div className="relative">
            <CurrencyInput id="land-acquisition-price" value={acquisitionPrice} onChange={setAcquisitionPrice} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" required />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="land-other-expenses" className="block text-sm font-medium text-gray-700 mb-1">필요경비</label>
          <div className="relative">
            <CurrencyInput id="land-other-expenses" value={otherExpenses} onChange={setOtherExpenses} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
         <div>
          <label htmlFor="holding-years" className="block text-sm font-medium text-gray-700 mb-1">보유 기간</label>
          <div className="relative">
            <input type="number" step="0.1" id="holding-years" value={holdingYears} onChange={(e) => setHoldingYears(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">년</span>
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
             <p className="text-gray-600">예상 양도소득세 (지방소득세 포함)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">양도차익</span><span>{formatCurrency(results.transferGain)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">장기보유특별공제</span><span>- {formatCurrency(results.longTermDeduction)}</span></div>
            <div className="flex justify-between font-medium"><span className="text-gray-500">과세표준</span><span>{formatCurrency(results.taxBase)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">적용세율</span><span>{results.appliedRate}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default LandCapitalGainsTaxForm;