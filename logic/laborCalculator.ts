
export interface SalaryConversions {
  annual: number;
  monthly: number;
  hourly: number;
}

const WEEKS_PER_YEAR = 52.14; // More precise average
const MONTHS_PER_YEAR = 12;

export function convertSalary(value: number, sourceType: string, hoursPerWeek: number): SalaryConversions {
  let annual = 0;
  let monthly = 0;
  let hourly = 0;

  if (hoursPerWeek <= 0) {
    return { annual: 0, monthly: 0, hourly: 0 };
  }

  switch (sourceType) {
    case 'annual':
      annual = value;
      monthly = annual / MONTHS_PER_YEAR;
      hourly = annual / (hoursPerWeek * WEEKS_PER_YEAR);
      break;
    case 'monthly':
      monthly = value;
      annual = monthly * MONTHS_PER_YEAR;
      hourly = annual / (hoursPerWeek * WEEKS_PER_YEAR);
      break;
    case 'hourly':
      hourly = value;
      annual = hourly * hoursPerWeek * WEEKS_PER_YEAR;
      monthly = annual / MONTHS_PER_YEAR;
      break;
  }

  return { annual, monthly, hourly };
}
