export interface OverseasStockTaxInput {
  transferPrice: number;
  acquisitionPrice: number;
  otherExpenses: number;
}

export interface OverseasStockTaxResult {
  transferGain: number;
  taxBase: number;
  totalTax: number;
}

const BASIC_DEDUCTION = 2500000; // 기본공제 250만원
const TAX_RATE = 0.22; // 양도소득세 20% + 지방소득세 2%

export function calculateOverseasStockTax(input: OverseasStockTaxInput): OverseasStockTaxResult {
  const transferGain = input.transferPrice - input.acquisitionPrice - input.otherExpenses;
  
  if (transferGain <= 0) {
    return { transferGain: 0, taxBase: 0, totalTax: 0 };
  }

  const taxBase = Math.max(0, transferGain - BASIC_DEDUCTION);
  const totalTax = taxBase * TAX_RATE;

  return {
    transferGain,
    taxBase,
    totalTax: Math.floor(totalTax),
  };
}
