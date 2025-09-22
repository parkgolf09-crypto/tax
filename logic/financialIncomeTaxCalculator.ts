import { getAnnualTax } from './salaryCalculator';

export interface FinancialIncomeTaxInput {
  interestIncome: number;
  dividendIncome: number;
  otherComprehensiveIncome: number;
  totalDeductions: number;
}

export interface FinancialIncomeTaxResult {
  totalFinancialIncome: number;
  isComprehensive: boolean;
  taxBase: number;
  calculatedTax: number;
  finalTax: number;
}

const THRESHOLD = 20000000;
const SEPARATE_TAX_RATE = 0.14; // Base rate without local tax

export function calculateFinancialIncomeTax(input: FinancialIncomeTaxInput): FinancialIncomeTaxResult {
  const { interestIncome, dividendIncome, otherComprehensiveIncome, totalDeductions } = input;
  const totalFinancialIncome = interestIncome + dividendIncome;

  if (totalFinancialIncome <= THRESHOLD) {
    // 분리과세 (Separate Taxation)
    const financialTax = totalFinancialIncome * SEPARATE_TAX_RATE;
    const taxBase = Math.max(0, otherComprehensiveIncome - totalDeductions);
    const otherTax = getAnnualTax(taxBase);
    const finalTax = financialTax + otherTax;

    return {
      totalFinancialIncome,
      isComprehensive: false,
      taxBase,
      calculatedTax: otherTax,
      finalTax: Math.floor(finalTax * 1.1), // Add 10% local tax at the end
    };
  } else {
    // 종합과세 (Comprehensive Taxation)
    const totalIncome = totalFinancialIncome + otherComprehensiveIncome;
    const taxBase = Math.max(0, totalIncome - totalDeductions);
    const calculatedTax = getAnnualTax(taxBase);
    
    // 비교과세 (Comparative Taxation)
    const taxOptionA = calculatedTax;
    const taxOptionB = (THRESHOLD * SEPARATE_TAX_RATE) + getAnnualTax(Math.max(0, (totalIncome - THRESHOLD) - totalDeductions));
    const finalCalculatedTax = Math.max(taxOptionA, taxOptionB);

    return {
      totalFinancialIncome,
      isComprehensive: true,
      taxBase,
      calculatedTax: finalCalculatedTax,
      finalTax: Math.floor(finalCalculatedTax * 1.1), // Add 10% local tax
    };
  }
}
