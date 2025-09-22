import { getAnnualTax } from './salaryCalculator';

export interface LandCapitalGainsTaxInput {
  transferPrice: number;
  acquisitionPrice: number;
  otherExpenses: number;
  holdingYears: number;
}

export interface LandCapitalGainsTaxResult {
  transferGain: number;
  longTermDeduction: number;
  taxBase: number;
  totalTax: number;
  appliedRate: string;
}

export function calculateLandCapitalGainsTax(input: LandCapitalGainsTaxInput): LandCapitalGainsTaxResult {
  const { transferPrice, acquisitionPrice, otherExpenses, holdingYears } = input;
  const transferGain = transferPrice - acquisitionPrice - otherExpenses;
  
  if (transferGain <= 0) {
    return { transferGain: 0, longTermDeduction: 0, taxBase: 0, totalTax: 0, appliedRate: '0%' };
  }

  // 장기보유특별공제 (Simplified)
  // 3년 이상 보유 시, 1년당 2%씩, 최대 30%
  const longTermDeductionRate = holdingYears >= 3 ? Math.min(30, Math.floor(holdingYears) * 2) : 0;
  const longTermDeduction = transferGain * (longTermDeductionRate / 100);
  
  const taxBase = transferGain - longTermDeduction;

  let baseTax = 0;
  let appliedRate = '';

  if (holdingYears < 1) {
    baseTax = taxBase * 0.5;
    appliedRate = '50%';
  } else if (holdingYears < 2) {
    baseTax = taxBase * 0.4;
    appliedRate = '40%';
  } else {
    baseTax = getAnnualTax(taxBase);
    appliedRate = '기본세율 (6% ~ 45%)';
  }

  const localIncomeTax = baseTax * 0.1;
  const totalTax = baseTax + localIncomeTax;

  return {
    transferGain,
    longTermDeduction,
    taxBase,
    totalTax: Math.floor(totalTax),
    appliedRate,
  };
}
