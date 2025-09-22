
import React, { useState } from 'react';
import { calculateComprehensiveTax, type ComprehensiveTaxResult } from '../logic/comprehensiveIncomeTaxCalculator';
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

const ComprehensiveIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [incomeAmount, setIncomeAmount] = useState('');
  const [deductions, setDeductions] = useState('');
  const [results, setResults] = useState<ComprehensiveTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setIncomeAmount('');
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
      const incomeNum = parseFormattedNumber(incomeAmount);
      const deductionsNum = parseFormattedNumber(deductions) || 0;

      if (isNaN(incomeNum) || incomeNum < 0) {
        setError('유효한 종합소득금액을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateComprehensiveTax({
        comprehensiveIncomeAmount: incomeNum,
        totalDeductions: deductionsNum
      });
      setResults(calculatedResults);

      const text = `종합소득금액 ${formatCurrency(incomeNum)}에 대한 예상 종합소득세는 ${formatCurrency(calculatedResults.calculatedTax)} 입니다.`;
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
            <label htmlFor="comprehensive-income-amount" className="block text-sm font-medium text-gray-700">
                종합소득금액 (A)
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="comprehensive-income-amount"
              value={incomeAmount}
              onChange={setIncomeAmount}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="사업, 이자, 배당, 연금, 기타소득 등 합산"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="total-deductions" className="block text-sm font-medium text-gray-700 mb-1">
            소득공제 (B)
          </label>
          <div className="relative">
            <CurrencyInput
              id="total-deductions"
              value={deductions}
              onChange={setDeductions}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="인적공제, 국민연금 등 합산"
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
             <p className="text-gray-600">예상 종합소득세 (산출세액)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.calculatedTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
                <span className="text-gray-500">과세표준 (A - B)</span>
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

export default ComprehensiveIncomeTaxForm;