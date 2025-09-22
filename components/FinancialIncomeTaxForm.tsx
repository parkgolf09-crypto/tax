
import React, { useState } from 'react';
import { calculateFinancialIncomeTax, type FinancialIncomeTaxResult } from '../logic/financialIncomeTaxCalculator';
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

const FinancialIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [interestIncome, setInterestIncome] = useState('');
  const [dividendIncome, setDividendIncome] = useState('');
  const [otherIncome, setOtherIncome] = useState('');
  const [deductions, setDeductions] = useState('');
  const [results, setResults] = useState<FinancialIncomeTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setInterestIncome('');
    setDividendIncome('');
    setOtherIncome('');
    setDeductions('');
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
      const interestNum = parseFormattedNumber(interestIncome) || 0;
      const dividendNum = parseFormattedNumber(dividendIncome) || 0;
      const otherNum = parseFormattedNumber(otherIncome) || 0;
      const deductionsNum = parseFormattedNumber(deductions) || 0;
      
      const calculatedResults = calculateFinancialIncomeTax({
        interestIncome: interestNum,
        dividendIncome: dividendNum,
        otherComprehensiveIncome: otherNum,
        totalDeductions: deductionsNum,
      });
      setResults(calculatedResults);

      const text = `총 금융소득 ${formatCurrency(calculatedResults.totalFinancialIncome)}의 예상 종합소득세는 ${formatCurrency(calculatedResults.finalTax)} 입니다.`;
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
            <label className="block text-sm font-medium text-gray-700">소득 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="interest-income-fin" className="block text-sm font-medium text-gray-700 mb-1">이자소득</label>
          <div className="relative">
            <CurrencyInput id="interest-income-fin" value={interestIncome} onChange={setInterestIncome} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="dividend-income-fin" className="block text-sm font-medium text-gray-700 mb-1">배당소득</label>
          <div className="relative">
            <CurrencyInput id="dividend-income-fin" value={dividendIncome} onChange={setDividendIncome} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="other-income-fin" className="block text-sm font-medium text-gray-700 mb-1">기타 종합소득 (근로, 사업 등)</label>
          <div className="relative">
            <CurrencyInput id="other-income-fin" value={otherIncome} onChange={setOtherIncome} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="deductions-fin" className="block text-sm font-medium text-gray-700 mb-1">소득공제 합계</label>
          <div className="relative">
            <CurrencyInput id="deductions-fin" value={deductions} onChange={setDeductions} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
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
             <p className="text-gray-600">예상 종합소득세</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.finalTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
             <div className={`flex justify-between font-bold ${results.isComprehensive ? 'text-red-600' : 'text-green-600'}`}>
                <span>금융소득 종합과세 대상</span>
                <span>{results.isComprehensive ? '예' : '아니오'}</span>
            </div>
            <div className="flex justify-between"><span className="text-gray-500">총 금융소득</span><span>{formatCurrency(results.totalFinancialIncome)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">과세표준</span><span>{formatCurrency(results.taxBase)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">산출세액</span><span>{formatCurrency(results.calculatedTax)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default FinancialIncomeTaxForm;