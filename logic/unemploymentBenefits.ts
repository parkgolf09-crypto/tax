export interface UnemploymentBenefitInput {
  age: number; // 50 미만 or 50 이상
  insurancePeriod: number; // 0.5, 1, 3, 5, 10
  averageDailyWage: number;
}

export interface UnemploymentBenefitResult {
  benefitDays: number;
  dailyBenefitAmount: number;
  totalBenefitAmount: number;
}

// 2025년 기준
const DAILY_CAP = 66000;
const DAILY_FLOOR_RATE = 0.8;
const MINIMUM_WAGE_HOURLY = 9860; // 2024년 기준, 2025년 변동 가능

const getBenefitDays = (age: number, period: number): number => {
  const isOver50 = age >= 50;
  if (period < 1) return 120;
  if (period < 3) return isOver50 ? 180 : 150;
  if (period < 5) return isOver50 ? 210 : 180;
  if (period < 10) return isOver50 ? 240 : 210;
  return isOver50 ? 270 : 240;
};

export function calculateUnemploymentBenefits(input: UnemploymentBenefitInput): UnemploymentBenefitResult {
  const benefitDays = getBenefitDays(input.age, input.insurancePeriod);
  
  const calculatedDailyBenefit = input.averageDailyWage * 0.6;
  
  const dailyFloor = MINIMUM_WAGE_HOURLY * 8 * DAILY_FLOOR_RATE;
  
  const dailyBenefitAmount = Math.max(dailyFloor, Math.min(calculatedDailyBenefit, DAILY_CAP));

  const totalBenefitAmount = dailyBenefitAmount * benefitDays;

  return {
    benefitDays,
    dailyBenefitAmount,
    totalBenefitAmount,
  };
}
