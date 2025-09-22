
export interface SalaryCalculationResult {
  monthlyTakeHome: number;
  nationalPension: number;
  healthInsurance: number;
  longTermCare: number;
  employmentInsurance: number;
  incomeTax: number;
  localIncomeTax: number;
  totalDeductions: number;
  monthlySalary: number;
}

// 2024년 기준 근로소득공제 (2025년에도 동일 적용)
export function getEarnedIncomeDeduction(annualSalary: number): number {
  if (annualSalary <= 5000000) {
    return annualSalary * 0.7;
  }
  if (annualSalary <= 15000000) {
    return 3500000 + (annualSalary - 5000000) * 0.4;
  }
  if (annualSalary <= 45000000) {
    return 7500000 + (annualSalary - 15000000) * 0.15;
  }
  if (annualSalary <= 100000000) {
    return 12000000 + (annualSalary - 45000000) * 0.05;
  }
  return 14750000 + (annualSalary - 100000000) * 0.02;
}

// 2024년 기준 소득세 (과세표준 기준) (2025년에도 동일 적용)
export function getAnnualTax(taxBase: number): number {
    if (taxBase <= 0) return 0;
    if (taxBase <= 14000000) return taxBase * 0.06;
    if (taxBase <= 50000000) return 840000 + (taxBase - 14000000) * 0.15;
    if (taxBase <= 88000000) return 6240000 + (taxBase - 50000000) * 0.24;
    if (taxBase <= 150000000) return 15360000 + (taxBase - 88000000) * 0.35;
    if (taxBase <= 300000000) return 37060000 + (taxBase - 150000000) * 0.38;
    if (taxBase <= 500000000) return 94060000 + (taxBase - 300000000) * 0.40;
    if (taxBase <= 1000000000) return 174060000 + (taxBase - 500000000) * 0.42;
    return 384060000 + (taxBase - 1000000000) * 0.45;
}


// NOTE: This is a simplified calculation for demonstration purposes.
// Actual tax calculations are more complex and subject to annual changes in rates and laws.
export function calculateSalaryDetails(
  annualSalary: number,
  numDependents: number
): SalaryCalculationResult {
  const emptyResult = { 
        monthlyTakeHome: 0, nationalPension: 0, healthInsurance: 0, longTermCare: 0, 
        employmentInsurance: 0, incomeTax: 0, localIncomeTax: 0, totalDeductions: 0, monthlySalary: 0 
    };

  if (!annualSalary || annualSalary <= 0 || numDependents < 1) {
    return emptyResult;
  }

  const monthlySalary = annualSalary / 12;

  // 4대보험 (4 Major Insurances) - 2024년 7월 기준
  const pensionBase = Math.max(390000, Math.min(monthlySalary, 6170000));
  const nationalPension = Math.floor((pensionBase * 0.045) / 10) * 10;
  
  const healthInsurance = Math.floor((monthlySalary * 0.03545) / 10) * 10;
  const longTermCare = Math.floor((healthInsurance * 0.1295) / 10) * 10;
  const employmentInsurance = Math.floor((monthlySalary * 0.009) / 10) * 10;

  // 소득세 (Income Tax)
  const earnedIncomeDeduction = getEarnedIncomeDeduction(annualSalary);
  const personalDeduction = numDependents * 1500000;
  const insuranceDeductions = (nationalPension + healthInsurance + longTermCare + employmentInsurance) * 12;

  const annualTaxBase = Math.max(0, annualSalary - earnedIncomeDeduction - personalDeduction - insuranceDeductions);
  
  const annualTax = getAnnualTax(annualTaxBase);

  const incomeTax = Math.floor(Math.max(0, annualTax) / 12 / 10) * 10;
  const localIncomeTax = Math.floor((incomeTax * 0.1) / 10) * 10;

  const totalDeductions = nationalPension + healthInsurance + longTermCare + employmentInsurance + incomeTax + localIncomeTax;
  const monthlyTakeHome = monthlySalary - totalDeductions;

  return {
    monthlyTakeHome,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localIncomeTax,
    totalDeductions,
    monthlySalary,
  };
}