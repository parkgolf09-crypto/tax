
import React, { useState } from 'react';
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

const DividendIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [dividendIncome, setDividendIncome] = useState('');
  const [tax, setTax] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);
  const TAX_RATE = 0.154; // 15.4% (Income tax 14% + Local income tax 1.4%)

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setDividendIncome('');
    setTax(null);
    setError('');
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTax(null);
    setResultText('');
    setError('');

    try {
      const incomeNum = parseFormattedNumber(dividendIncome);

      if (isNaN(incomeNum) || incomeNum < 0) {
        setError('유효한 배당소득을 입력해주세요.');
        return;
      }
      
      const calculatedTax = incomeNum * TAX_RATE;
      setTax(calculatedTax);

      const text = `배당소득 ${formatCurrency(incomeNum)}의 예상 배당소득세는 ${formatCurrency(calculatedTax)} 입니다.`;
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
            <label htmlFor="dividend-income" className="block text-sm font-medium text-gray-700">
                배당소득 금액
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="dividend-income"
              value={dividendIncome}
              onChange={setDividendIncome}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="예: 1,000,000"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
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
      {tax !== null && (
        <ResultPanel>
           <div className="text-center">
             <p className="text-gray-600">예상 배당소득세 (원천징수)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(tax)}</p>
           </div>
           {resultText && <ShareResult resultText={resultText} />}
           <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
           <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default DividendIncomeTaxForm;