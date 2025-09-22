
import React, { useState } from 'react';
import { calculateSeveranceIncomeTax, type SeveranceIncomeTaxResult } from '../logic/severanceIncomeTaxCalculator';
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

const SeveranceIncomeTaxForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [severancePay, setSeverancePay] = useState('');
  const [yearsOfService, setYearsOfService] = useState('');
  const [results, setResults] = useState<SeveranceIncomeTaxResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setSeverancePay('');
    setYearsOfService('');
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
      const payNum = parseFormattedNumber(severancePay);
      const yearsNum = parseInt(yearsOfService, 10);

      if (isNaN(payNum) || isNaN(yearsNum) || payNum <= 0 || yearsNum <= 0) {
        setError('퇴직금과 근속연수를 정확히 입력해주세요.');
        return;
      }
      
      const calculatedResults = calculateSeveranceIncomeTax({
        severancePay: payNum,
        yearsOfService: yearsNum,
      });
      setResults(calculatedResults);

      const text = `퇴직금 ${formatCurrency(payNum)} (근속 ${yearsNum}년)에 대한 예상 퇴직소득세는 ${formatCurrency(calculatedResults.finalTax)} 입니다.`;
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
            <label htmlFor="severance-pay" className="block text-sm font-medium text-gray-700">퇴직금 (세전)</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <div className="relative">
            <CurrencyInput id="severance-pay" value={severancePay} onChange={setSeverancePay} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" required />
            <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
          </div>
        </div>
        <div>
          <label htmlFor="years-of-service" className="block text-sm font-medium text-gray-700 mb-1">근속연수</label>
          <div className="relative">
            <input type="number" id="years-of-service" value={yearsOfService} onChange={(e) => setYearsOfService(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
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
             <p className="text-gray-600">예상 퇴직소득세</p>
             <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.finalTax)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">퇴직소득금액</span><span>{formatCurrency(results.severancePay)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">근속연수 공제</span><span>- {formatCurrency(results.serviceYearDeduction)}</span></div>
            <div className="flex justify-between font-medium"><span className="text-gray-500">과세표준 (환산 전)</span><span>{formatCurrency(results.taxBaseBeforeConversion)}</span></div>
             <div className="flex justify-between"><span className="text-gray-500">연간 환산 과세표준</span><span>{formatCurrency(results.annualizedTaxBase)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default SeveranceIncomeTaxForm;