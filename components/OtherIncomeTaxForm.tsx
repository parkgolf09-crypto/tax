
import React, { useState } from 'react';
import { calculateOtherIncomeTax, type OtherIncomeTaxResult } from '../logic/otherIncomeTaxCalculator';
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

const OtherIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [incomeAmount, setIncomeAmount] = useState('');
  const [expenseRate, setExpenseRate] = useState('60');
  const [results, setResults] = useState<OtherIncomeTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setIncomeAmount('');
    setExpenseRate('60');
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
      const rateNum = parseFloat(expenseRate);

      if (isNaN(incomeNum) || incomeNum < 0) {
        setError('유효한 기타소득 금액을 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateOtherIncomeTax({
        totalIncome: incomeNum,
        expenseRate: rateNum,
      });
      setResults(calculatedResults);

      const text = `기타소득 ${formatCurrency(incomeNum)}에 대한 예상 기타소득세는 ${formatCurrency(calculatedResults.totalTax)} 입니다.`;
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
            <label htmlFor="other-income-amount" className="block text-sm font-medium text-gray-700">
                기타소득 총액
            </label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput
              id="other-income-amount"
              value={incomeAmount}
              onChange={setIncomeAmount}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-right pr-10"
              placeholder="강연료, 원고료 등"
              required
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
         <div>
          <label htmlFor="expense-rate" className="block text-sm font-medium text-gray-700 mb-1">
            필요경비율
          </label>
          <select id="expense-rate" value={expenseRate} onChange={(e) => setExpenseRate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
            <option value="60">60% (일반적인 경우)</option>
            <option value="80">80% (주택입주 지체상금 등)</option>
            <option value="0">0% (입증경비 없음)</option>
          </select>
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
             <p className="text-gray-600">예상 기타소득세 (원천징수)</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">기타소득금액 (경비 제외)</span><span>{formatCurrency(results.incomeAfterExpenses)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">원천징수세율</span><span>22% (지방소득세 포함)</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default OtherIncomeTaxForm;