
import React, { useState } from 'react';
import { calculateDismissalNoticeAllowance } from '../logic/allowanceCalculators';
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

const DismissalNoticeAllowanceForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [wage, setWage] = useState('');
  const [wageType, setWageType] = useState<'ordinary' | 'average'>('ordinary');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setWage('');
    setWageType('ordinary');
    setResult(null);
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');
    
    try {
      const wageNum = parseFormattedNumber(wage);
      const allowance = calculateDismissalNoticeAllowance(wageNum, wageType);
      setResult(allowance);
      setResultText(`예상 해고예고수당은 ${formatCurrency(allowance)} 입니다.`);
    } catch (err) {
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
            <label className="block text-sm font-medium text-gray-700">임금 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">임금 종류</label>
          <select value={wageType} onChange={e => setWageType(e.target.value as 'ordinary' | 'average')} className="w-full px-3 py-2 border border-gray-300 rounded-md">
            <option value="ordinary">통상임금</option>
            <option value="average">평균임금</option>
          </select>
        </div>
        <div>
          <label htmlFor="wage-dismissal" className="block text-sm font-medium text-gray-700 mb-1">1일 {wageType === 'ordinary' ? '통상' : '평균'}임금</label>
          <CurrencyInput id="wage-dismissal" value={wage} onChange={setWage} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" required />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 해고예고수당</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(result)}</p>
            <p className="text-xs text-gray-500 mt-2">※ 30일분 이상의 통상임금 또는 평균임금</p>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default DismissalNoticeAllowanceForm;