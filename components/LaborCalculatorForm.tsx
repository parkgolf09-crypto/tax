
import React, { useState, useEffect } from 'react';
import { convertSalary } from '../logic/laborCalculator';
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

const LaborCalculatorForm: React.FC<FormProps> = ({ isAdminMode, adSlot }) => {
  const initialValues = {
    annual: '',
    monthly: '',
    hourly: '',
    hoursPerWeek: '40',
  };
  const [values, setValues] = useState(initialValues);
  const [lastChanged, setLastChanged] = useState<keyof typeof values | null>(null);
  const [resultText, setResultText] = useState('');

  const handleReset = () => {
    setValues(initialValues);
    setLastChanged(null);
    setResultText('');
  };

  useEffect(() => {
    if (!lastChanged) return;

    try {
        const sourceValue = parseFormattedNumber(values[lastChanged]);
        const hours = parseFloat(values.hoursPerWeek) || 0;

        if (!isNaN(sourceValue) && sourceValue >= 0 && hours > 0) {
            const results = convertSalary(sourceValue, lastChanged, hours);
            const newValues = {
                annual: Math.round(results.annual).toLocaleString(),
                monthly: Math.round(results.monthly).toLocaleString(),
                hourly: Math.round(results.hourly).toLocaleString(),
            };
            
            setValues(prev => ({
                ...prev,
                annual: lastChanged === 'annual' ? prev.annual : newValues.annual,
                monthly: lastChanged === 'monthly' ? prev.monthly : newValues.monthly,
                hourly: lastChanged === 'hourly' ? prev.hourly : newValues.hourly,
            }));

            const text = `계산 결과: 연봉 ${newValues.annual}원 ↔ 월급 ${newValues.monthly}원 ↔ 시급 ${newValues.hourly}원 (주 ${values.hoursPerWeek}시간 기준)`;
            setResultText(text);
        }
    } catch(e) {
        console.error("Salary conversion failed:", e);
    }

  }, [values[lastChanged as keyof typeof values], values.hoursPerWeek]);

  const handleChange = (name: keyof typeof values, value: string) => {
    setValues(prev => ({ ...prev, [name]: value }));
    if(name !== 'hoursPerWeek') {
      setLastChanged(name);
    }
  };
  
  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     setValues(prev => ({ ...prev, hoursPerWeek: e.target.value }));
     if(lastChanged) {
        const currentLastChanged = lastChanged;
        setLastChanged(null); // Force re-trigger of useEffect
        setTimeout(() => setLastChanged(currentLastChanged), 0);
     }
  }

  return (
    <div className="space-y-4">
      <AdsensePlaceholder title="계산기 폼 상단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
       <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-gray-700">기준</label>
        <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-700">초기화</button>
      </div>
      <div>
        <p className="text-xs text-gray-500">연봉, 월급, 시급 중 하나를 입력하면 나머지가 자동 계산됩니다.</p>
      </div>
      <div>
        <label htmlFor="annual-salary-conv" className="block text-sm font-medium text-gray-700 mb-1">연봉</label>
        <div className="relative">
          <CurrencyInput id="annual-salary-conv" value={values.annual} onChange={(val) => handleChange('annual', val)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
        </div>
      </div>
       <div>
        <label htmlFor="monthly-salary-conv" className="block text-sm font-medium text-gray-700 mb-1">월급</label>
        <div className="relative">
          <CurrencyInput id="monthly-salary-conv" value={values.monthly} onChange={(val) => handleChange('monthly', val)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
        </div>
      </div>
       <div>
        <label htmlFor="hourly-wage-conv" className="block text-sm font-medium text-gray-700 mb-1">시급</label>
        <div className="relative">
          <CurrencyInput id="hourly-wage-conv" value={values.hourly} onChange={(val) => handleChange('hourly', val)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-right pr-10" />
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">원</span>
        </div>
      </div>
       <div className="pt-2">
        <label htmlFor="hours-per-week-conv" className="block text-sm font-medium text-gray-700 mb-1">주당 근무시간</label>
        <input type="number" id="hours-per-week-conv" value={values.hoursPerWeek} onChange={handleHoursChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
      </div>
       {resultText && (
        <ResultPanel>
           <ShareResult resultText={resultText} />
           <AdsensePlaceholder title="계산 결과 하단 광고" isAdminMode={isAdminMode} adSlot={adSlot} />
           <NewsletterPlaceholder isAdminMode={isAdminMode} />
        </ResultPanel>
       )}
    </div>
  );
};

export default LaborCalculatorForm;