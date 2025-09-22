
import React, { useState } from 'react';
import { calculateUnemploymentBenefits, type UnemploymentBenefitResult } from '../logic/unemploymentBenefits';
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

const UnemploymentBenefitsForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const [age, setAge] = useState('30');
  const [insurancePeriod, setInsurancePeriod] = useState('3');
  const [averageWage, setAverageWage] = useState('');
  const [results, setResults] = useState<UnemploymentBenefitResult | null>(null);
  const [error, setError] = useState('');
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const formatCurrency = (value: number) => `${Math.round(value).toLocaleString()}원`;
  
  const handleReset = () => {
    setAge('30');
    setInsurancePeriod('3');
    setAverageWage('');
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
      const ageNum = parseInt(age, 10);
      const periodNum = parseFloat(insurancePeriod);
      const wageNum = parseFormattedNumber(averageWage);

      if (isNaN(wageNum) || wageNum <= 0) {
          setError('유효한 1일 평균임금을 입력해주세요.');
          return;
      }

      const calculatedResults = calculateUnemploymentBenefits({ age: ageNum, insurancePeriod: periodNum, averageDailyWage: wageNum });
      setResults(calculatedResults);
      const text = `예상 실업급여 총액은 ${formatCurrency(calculatedResults.totalBenefitAmount)} 입니다. (1일 ${formatCurrency(calculatedResults.dailyBenefitAmount)})`;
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
            <label className="block text-sm font-medium text-gray-700">수급자 정보</label>
            <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
        </div>
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">퇴사 당시 만 나이</label>
          <select id="age" value={age} onChange={e => setAge(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md">
            <option value="30">50세 미만</option>
            <option value="50">50세 이상</option>
          </select>
        </div>
        <div>
          <label htmlFor="insurancePeriod" className="block text-sm font-medium text-gray-700 mb-1">고용보험 가입기간</label>
          <select id="insurancePeriod" value={insurancePeriod} onChange={e => setInsurancePeriod(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md">
            <option value="0.5">1년 미만</option>
            <option value="1">1년 이상 ~ 3년 미만</option>
            <option value="3">3년 이상 ~ 5년 미만</option>
            <option value="5">5년 이상 ~ 10년 미만</option>
            <option value="10">10년 이상</option>
          </select>
        </div>
        <div>
          <label htmlFor="averageWage" className="block text-sm font-medium text-gray-700 mb-1">1일 평균임금</label>
          <CurrencyInput id="averageWage" value={averageWage} onChange={setAverageWage} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right" placeholder="평균임금 계산기 참고" required />
           <p className="text-xs text-gray-500 mt-1">※ 정확한 금액은 '평균임금 계산기'를 통해 확인하세요.</p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400">
            {loading ? '계산 중...' : '계산하기'}
        </button>
      </form>
      {results && (
        <ResultPanel>
          <div className="text-center">
            <p className="text-gray-600">예상 실업급여 총액</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(results.totalBenefitAmount)}</p>
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">지급일수</span><span>{results.benefitDays}일</span></div>
            <div className="flex justify-between"><span className="text-gray-500">1일 수급액</span><span>{formatCurrency(results.dailyBenefitAmount)}</span></div>
          </div>
          {resultText && <ShareResult resultText={resultText} />}
          <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
          <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
      )}
    </div>
  );
};

export default UnemploymentBenefitsForm;