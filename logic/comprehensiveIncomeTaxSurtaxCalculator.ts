export interface SurtaxInput {
  unpaidTax: number;
  daysOverdue: number;
}

export interface SurtaxResult {
  failureToFilePenalty: number;
  underpaymentPenalty: number;
  totalSurtax: number;
}

// NOTE: This is a simplified calculation for general estimation.
// Actual surtax can be more complex with various reductions and different rates.
export function calculateSurtax(input: SurtaxInput): SurtaxResult {
  if (input.unpaidTax <= 0 || input.daysOverdue <= 0) {
    return { failureToFilePenalty: 0, underpaymentPenalty: 0, totalSurtax: 0 };
  }

  // 1. 무신고 가산세 (Penalty for failure to file)
  // General rate is 20% of the unpaid tax.
  const failureToFilePenalty = input.unpaidTax * 0.20;

  // 2. 납부지연 가산세 (Underpayment penalty)
  // Daily interest rate is 0.022% (2.2 / 10000)
  const DAILY_INTEREST_RATE = 0.00022;
  const underpaymentPenalty = input.unpaidTax * input.daysOverdue * DAILY_INTEREST_RATE;

  const totalSurtax = failureToFilePenalty + underpaymentPenalty;

  return {
    failureToFilePenalty,
    underpaymentPenalty,
    totalSurtax,
  };
}
