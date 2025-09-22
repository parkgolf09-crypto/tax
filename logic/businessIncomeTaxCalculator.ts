import { getAnnualTax } from './salaryCalculator';

export interface BusinessTaxInput {
  totalRevenue: number;
  necessaryExpenses: number;
  totalDeductions: number;
}

export interface BusinessTaxResult {
  businessIncome: number;
  taxBase: number;
  calculatedTax: number;
}

export function calculateBusinessTax(input: BusinessTaxInput): BusinessTaxResult {
  const businessIncome = Math.max(0, input.totalRevenue - input.necessaryExpenses);
  const taxBase = Math.max(0, businessIncome - input.totalDeductions);
  const calculatedTax = getAnnualTax(taxBase);

  return {
    businessIncome,
    taxBase,
    calculatedTax: Math.max(0, calculatedTax),
  };
}
