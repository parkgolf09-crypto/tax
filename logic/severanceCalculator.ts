export interface SeverancePayInput {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  last3MonthsSalaries: [number, number, number];
  annualBonus: number;
  annualLeaveAllowance: number;
}

export interface SeverancePayResult {
  daysOfEmployment: number;
  averageDailyWage: number;
  severancePay: number;
}

export function calculateSeverancePay(input: SeverancePayInput): SeverancePayResult {
  if (!input.startDate || !input.endDate) {
    return { daysOfEmployment: 0, averageDailyWage: 0, severancePay: 0 };
  }
  
  const start = new Date(input.startDate);
  const end = new Date(input.endDate);
  // Add 1 day to include the last day
  const daysOfEmployment = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)) + 1;
  
  const total3MonthSalary = input.last3MonthsSalaries.reduce((a, b) => a + b, 0);
  const bonusFor3Months = (input.annualBonus / 12) * 3;
  const annualLeaveFor3Months = (input.annualLeaveAllowance / 12) * 3;
  const totalWagesForAvg = total3MonthSalary + bonusFor3Months + annualLeaveFor3Months;

  if (daysOfEmployment < 365 || totalWagesForAvg <= 0) {
    return { daysOfEmployment: Math.floor(daysOfEmployment), averageDailyWage: 0, severancePay: 0 };
  }
  
  // Calculate the total number of days in the last 3 months before the end date
  const periodStartDate = new Date(end);
  periodStartDate.setMonth(periodStartDate.getMonth() - 3);
  
  // A more robust way to calculate days in the last 3 months
  let daysInLast3Months = 0;
  for (let i = 0; i < 3; i++) {
    const d = new Date(end.getFullYear(), end.getMonth() - i, 0);
    daysInLast3Months += d.getDate();
  }

  // A simple average if specific days aren't reliable
  if (daysInLast3Months < 88 || daysInLast3Months > 94) {
      daysInLast3Months = (end.getTime() - periodStartDate.getTime()) / (1000 * 3600 * 24);
  }

  
  const averageDailyWage = totalWagesForAvg / (daysInLast3Months > 0 ? daysInLast3Months : 91);

  const severancePay = averageDailyWage * 30 * (daysOfEmployment / 365);

  return { 
    daysOfEmployment: Math.floor(daysOfEmployment), 
    averageDailyWage, 
    severancePay 
  };
}