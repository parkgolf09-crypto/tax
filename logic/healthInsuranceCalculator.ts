export interface HealthInsuranceResult {
  healthPremium: number;
  longTermCarePremium: number;
  totalMonthlyPremium: number;
}

// NOTE: This is a highly simplified calculation for 지역가입자 (self-employed).
// Actual calculations are complex and include scores for property and cars.
// This model provides an estimate based on income only.

const HEALTH_INSURANCE_RATE = 0.0709; // 7.09% for 2024/2025
const LONG_TERM_CARE_RATE = 0.1295; // 12.95% of health premium

export function calculateHealthInsurance(annualIncome: number): HealthInsuranceResult {
  if (annualIncome <= 0) {
    return { healthPremium: 0, longTermCarePremium: 0, totalMonthlyPremium: 0 };
  }

  // The '소득월액' (monthly income for insurance) is the annual income divided by 12.
  const monthlyIncome = annualIncome / 12;
  
  // Calculate health premium based on the monthly income.
  const healthPremium = Math.floor((monthlyIncome * HEALTH_INSURANCE_RATE) / 10) * 10;
  
  // Long-term care is a percentage of the health premium.
  const longTermCarePremium = Math.floor((healthPremium * LONG_TERM_CARE_RATE) / 10) * 10;
  
  const totalMonthlyPremium = healthPremium + longTermCarePremium;

  return {
    healthPremium,
    longTermCarePremium,
    totalMonthlyPremium,
  };
}
