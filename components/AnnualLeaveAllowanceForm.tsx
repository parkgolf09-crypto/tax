
import React, { useState } from 'react';
import { calculateAnnualLeaveAllowance } from '../logic/allowanceCalculators';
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

const AnnualLeaveAllowanceForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [unusedDays, setUnusedDays] = useState('');
  const [dailyWage, setDailyWage] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setUnusedDays('');
    setDailyWage('');
    setResult(null);
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');

    try {
      const days = parseInt(unusedDays, 10);
      const wage = parseFormattedNumber(dailyWage);
      const allowance = calculateAnnualLeaveAllowance(days, wage);
      setResult(allowance);
      setResultText(`미사용 연차 ${days}일에 대한 예상 수당은 ${formatCurrency(allowance)} 입니다.`);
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
            <label className="block text-sm font-medium text-gray-700">연차 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="unused-days" className="block text-sm font-medium text-gray-700 mb-1">미사용 연차일수</label>
          <input type="number" id="unused-days" value={unusedDays} onChange={e => setUnusedDays(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
        </div>
        <div>
          <label htmlFor="daily-wage-leave" className="block text-sm font-medium text-gray-700 mb-1">1일 통상임금</label>
          <CurrencyInput id="daily-wage-leave" value={dailyWage} onChange={setDailyWage} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" required />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 연차수당</p>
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

export default AnnualLeaveAllowanceForm;