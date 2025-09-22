
import React, { useState } from 'react';
import { calculateCorporateTax, type CorporateTaxResult } from '../logic/corporateTax';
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

const CorporateTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [taxableIncome, setTaxableIncome] = useState('');
  const [results, setResults] = useState<CorporateTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setTaxableIncome('');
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
      const incomeNum = parseFormattedNumber(taxableIncome);

      if (isNaN(incomeNum) || incomeNum < 0) {
        setError('유효한 과세표준을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateCorporateTax(incomeNum);
      setResults(calculatedResults);

      const text = `과세표준 ${formatCurrency(incomeNum)}의 예상 법인세(지방세 포함)는 ${formatCurrency(calculatedResults.taxAmount)} 입니다.`;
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
            <label htmlFor="taxable-income" className="block text-sm font-medium text-gray-700">
                과세표준
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="taxable-income"
              value={taxableIncome}
              onChange={setTaxableIncome}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="예: 500,000,000"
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
      {results && (
        <ResultPanel>
          <div className="text-center">
             <p className="text-gray-600">예상 법인세 (지방소득세 포함)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.taxAmount)}</p>
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
                <span className="text-gray-500">적용 세율 구간</span>
                <span className="font-medium">{results.taxRate}</span>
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

export default CorporateTaxForm;