
import React, { useState } from 'react';
import { calculateBusinessTax, type BusinessTaxResult } from '../logic/businessIncomeTaxCalculator';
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

const BusinessIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [revenue, setRevenue] = useState('');
  const [expenses, setExpenses] = useState('');
  const [deductions, setDeductions] = useState('');
  const [results, setResults] = useState<BusinessTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setRevenue('');
    setExpenses('');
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
      const revenueNum = parseFormattedNumber(revenue);
      const expensesNum = parseFormattedNumber(expenses) || 0;
      const deductionsNum = parseFormattedNumber(deductions) || 0;

      if (isNaN(revenueNum) || revenueNum < 0) {
        setError('유효한 수입금액을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateBusinessTax({
        totalRevenue: revenueNum,
        necessaryExpenses: expensesNum,
        totalDeductions: deductionsNum
      });
      setResults(calculatedResults);

      const text = `사업소득금액 ${formatCurrency(calculatedResults.businessIncome)}에 대한 예상 사업소득세는 ${formatCurrency(calculatedResults.calculatedTax)} 입니다.`;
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
            <label className="block text-sm font-medium text-gray-700">사업소득 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="business-revenue" className="block text-sm font-medium text-gray-700 mb-1">총 수입금액 (매출)</label>
          <div className="relative">
            <CurrencyInput id="business-revenue" value={revenue} onChange={setRevenue} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" required />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="business-expenses" className="block text-sm font-medium text-gray-700 mb-1">필요경비</label>
          <div className="relative">
            <CurrencyInput id="business-expenses" value={expenses} onChange={setExpenses} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="business-deductions" className="block text-sm font-medium text-gray-700 mb-1">소득공제</label>
          <div className="relative">
            <CurrencyInput id="business-deductions" value={deductions} onChange={setDeductions} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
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
             <p className="text-gray-600">예상 사업소득세 (산출세액)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.calculatedTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">사업소득금액</span><span>{formatCurrency(results.businessIncome)}</span></div>
            <div className="flex justify-between font-medium"><span className="text-gray-500">과세표준</span><span>{formatCurrency(results.taxBase)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default BusinessIncomeTaxForm;