import { getAnnualTax } from './salaryCalculator';

export interface ComprehensiveTaxInput {
  comprehensiveIncomeAmount: number; // 종합소득금액
  totalDeductions: number; // 소득공제
}

export interface ComprehensiveTaxResult {
  taxBase: number; // 과세표준
  calculatedTax: number; // 산출세액
}

export function calculateComprehensiveTax(input: ComprehensiveTaxInput): ComprehensiveTaxResult {
  if (input.comprehensiveIncomeAmount < 0) {
    return { taxBase: 0, calculatedTax: 0 };
  }

  const taxBase = Math.max(0, input.comprehensiveIncomeAmount - input.totalDeductions);
  const calculatedTax = getAnnualTax(taxBase);

  return {
    taxBase,
    calculatedTax: Math.max(0, calculatedTax),
  };
}
