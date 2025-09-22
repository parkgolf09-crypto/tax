
import React, { useState } from 'react';
import { calculateOrdinaryWage } from '../logic/wageCalculators';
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

const OrdinaryWageForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [basicSalary, setBasicSalary] = useState('');
  const [fixedAllowances, setFixedAllowances] = useState('');
  const [workHours, setWorkHours] = useState('209');
  const [result, setResult] = useState<number | null>(null);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;

  const handleReset = () => {
    setBasicSalary('');
    setFixedAllowances('');
    setWorkHours('209');
    setResult(null);
    setResultText('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResultText('');
    
    try {
      const basic = parseFormattedNumber(basicSalary) || 0;
      const allowances = parseFormattedNumber(fixedAllowances) || 0;
      const hours = parseFloat(workHours);

      const monthlyWage = calculateOrdinaryWage({ basicSalary: basic, fixedAllowances: allowances });
      setResult(monthlyWage);
      
      const text = `월 통상임금은 ${formatCurrency(monthlyWage)} 이며, 통상 시급은 ${formatCurrency(monthlyWage / (hours > 0 ? hours : 1))} 입니다.`;
      setResultText(text);
    } catch (err) {
      setResult(null);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-xs text-center text-gray-500">통상임금은 연장/야간/휴일근로수당, 연차수당, 해고예고수당 등을 산정하는 기준이 됩니다.</p>
      <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700">임금 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="basic-salary" className="block text-sm font-medium text-gray-700 mb-1">월 기본급</label>
          <CurrencyInput id="basic-salary" value={basicSalary} onChange={setBasicSalary} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" required />
        </div>
        <div>
          <label htmlFor="fixed-allowances" className="block text-sm font-medium text-gray-700 mb-1">월 고정수당</label>
          <CurrencyInput id="fixed-allowances" value={fixedAllowances} onChange={setFixedAllowances} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" placeholder="직책수당, 식대 등" />
        </div>
         <div>
          <label htmlFor="work-hours" className="block text-sm font-medium text-gray-700 mb-1">월 소정근로시간</label>
          <input type="number" id="work-hours" value={workHours} onChange={(e) => setWorkHours(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
           <p className="text-xs text-gray-500 mt-1">※ 주 40시간 근무 시 통상 209시간</p>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {result !== null && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">월 통상임금</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(result)}</p>
            <p className="text-gray-600 mt-2">통상 시급</p>
            <p className="text-xl font-bold text-blue-500">{formatCurrency(result / (parseFloat(workHours) || 1))}</p>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default OrdinaryWageForm;