
import React, { useState } from 'react';
import { calculateWeeklyHolidayAllowance } from '../logic/allowanceCalculators';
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

const WeeklyHolidayAllowanceForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [hourlyWage, setHourlyWage] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setHourlyWage('');
    setHoursPerWeek('');
    setResult(null);
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');

    try {
      const wage = parseFormattedNumber(hourlyWage);
      const hours = parseFloat(hoursPerWeek);
      const allowance = calculateWeeklyHolidayAllowance(wage, hours);
      setResult(allowance);
      setResultText(`주 ${hours}시간 근무 시, 예상 주휴수당은 ${formatCurrency(allowance)} 입니다.`);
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
            <label className="block text-sm font-medium text-gray-700">근무 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="hourly-wage-weekly" className="block text-sm font-medium text-gray-700 mb-1">시급</label>
          <CurrencyInput id="hourly-wage-weekly" value={hourlyWage} onChange={setHourlyWage} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" required />
        </div>
        <div>
          <label htmlFor="hours-per-week-weekly" className="block text-sm font-medium text-gray-700 mb-1">1주 소정근로시간</label>
          <input type="number" id="hours-per-week-weekly" value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
        </div>
         <p className="text-xs text-gray-500 mt-1">※ 주 15시간 이상 근무 시 지급 대상입니다.</p>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 주휴수당 (1주)</p>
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

export default WeeklyHolidayAllowanceForm;