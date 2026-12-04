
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

// 2024년 기준 근로소득공제 (2025년에도 동일 적용, 공제한도 2,000만원)
export function getEarnedIncomeDeduction(annualSalary: number): number {
  let deduction: number;
  if (annualSalary <= 5000000) {
    deduction = annualSalary * 0.7;
  } else if (annualSalary <= 15000000) {
    deduction = 3500000 + (annualSalary - 5000000) * 0.4;
  } else if (annualSalary <= 45000000) {
    deduction = 7500000 + (annualSalary - 15000000) * 0.15;
  } else if (annualSalary <= 100000000) {
    deduction = 12000000 + (annualSalary - 45000000) * 0.05;
  } else {
    deduction = 14750000 + (annualSalary - 100000000) * 0.02;
  }
  return Math.min(deduction, 20000000);
}

// 근로소득세액공제 (소득세법 §59) — 총급여 구간별 한도 적용
export function getEarnedIncomeTaxCredit(annualTax: number, annualSalary: number): number {
  if (annualTax <= 0 || annualSalary <= 0) return 0;

  const base = annualTax <= 1300000
    ? annualTax * 0.55
    : 715000 + (annualTax - 1300000) * 0.3;

  let cap: number;
  if (annualSalary <= 33000000) {
    cap = 740000;
  } else if (annualSalary <= 70000000) {
    cap = Math.max(740000 - (annualSalary - 33000000) * 0.008, 660000);
  } else if (annualSalary <= 120000000) {
    cap = Math.max(660000 - (annualSalary - 70000000) * 0.5, 500000);
  } else {
    cap = Math.max(500000 - (annualSalary - 120000000) * 0.5, 200000);
  }

  return Math.min(base, cap, annualTax);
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
  
  const grossAnnualTax = getAnnualTax(annualTaxBase);
  const annualTax = Math.max(0, grossAnnualTax - getEarnedIncomeTaxCredit(grossAnnualTax, annualSalary));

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