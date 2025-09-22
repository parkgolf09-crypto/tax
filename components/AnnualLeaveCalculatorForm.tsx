
import React, { useState } from 'react';
import { calculateAnnualLeave } from '../logic/annualLeave';
import ShareResult from './ShareResult';
import AdsensePlaceholder from './AdsensePlaceholder';
import NewsletterPlaceholder from './NewsletterPlaceholder';
import ResultPanel from './ResultPanel';

interface FormProps { 
    isAdminMode: boolean;
    adSlot: string;
}

const AnnualLeaveCalculatorForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [startDate, setStartDate] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = () => {
    setStartDate('');
    setResult(null);
    setResultText('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');
    setError('');

    try {
        if (!startDate) {
            setError('입사일을 선택해주세요.');
            return;
        }
        const leaveDays = calculateAnnualLeave(startDate);
        setResult(leaveDays);
        setResultText(`입사일 기준, 발생 연차는 ${leaveDays}일 입니다.`);
    } catch(err) {
        setError('계산 중 오류가 발생했습니다.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-between items-center">
            <label htmlFor="start-date-leave" className="block text-sm font-medium text-gray-700">입사일</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <input type="date" id="start-date-leave" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">발생 연차</p>
            <p className="text-2xl font-bold text-blue-600">{result}일</p>
            <p className="text-xs text-gray-500 mt-2">※ 1년 미만 재직자는 1개월 개근 시 1일씩 발생</p>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default AnnualLeaveCalculatorForm;