
import React, { useState } from 'react';
import { calculateShutdownAllowance } from '../logic/allowanceCalculators';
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

const ShutdownAllowanceForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [averageWage, setAverageWage] = useState('');
  const [shutdownDays, setShutdownDays] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setAverageWage('');
    setShutdownDays('');
    setResult(null);
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');

    try {
      const wage = parseFormattedNumber(averageWage);
      const days = parseInt(shutdownDays, 10);
      const allowance = calculateShutdownAllowance(wage, days);
      setResult(allowance);
      setResultText(`휴업수당(${days}일) 예상 금액은 ${formatCurrency(allowance)} 입니다.`);
    } catch(err) {
      setResult(null);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-between items-center">
            <label htmlFor="average-wage-shutdown" className="block text-sm font-medium text-gray-700">1일 평균임금</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <CurrencyInput id="average-wage-shutdown" value={averageWage} onChange={setAverageWage} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" required />
        </div>
        <div>
          <label htmlFor="shutdown-days" className="block text-sm font-medium text-gray-700 mb-1">휴업일수</label>
          <input type="number" id="shutdown-days" value={shutdownDays} onChange={e => setShutdownDays(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 휴업수당</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(result)}</p>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default ShutdownAllowanceForm;