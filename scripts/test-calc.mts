// 계산 로직 스팟 검증 — 알려진 값과 비교
import { calculateEarnedIncomeTax } from "../logic/earnedIncomeTaxCalculator";
import { calculateFourMajorInsurances } from "../logic/fourMajorInsurances";
import { calculateSalaryDetails } from "../logic/salaryCalculator";
import { calculateSeverancePay } from "../logic/severanceCalculator";
import { calculateComprehensiveTax } from "../logic/comprehensiveIncomeTaxCalculator";
import { convertSalary } from "../logic/laborCalculator";
import { calculateDailyWorkerTax } from "../logic/dailyWorkerTax";
import { calculateAnnualLeave } from "../logic/annualLeave";
import { calculateCorporateTax } from "../logic/corporateTax";

const won = (n: number) => Math.round(n).toLocaleString("ko-KR");

console.log("=== 근로소득세 (연봉 4,000만, 부양가족 1) ===");
console.log(calculateEarnedIncomeTax(40_000_000, 1));

console.log("\n=== 4대보험 (월급 300만) ===");
console.log(calculateFourMajorInsurances(3_000_000));

console.log("\n=== 월급 계산 (연봉 4,320만, 부양가족 1) ===");
console.log(calculateSalaryDetails(43_200_000, 1));

console.log("\n=== 퇴직금 (2020-01-01~2024-12-31, 월300만×3, 상여240만, 연차수당30만) ===");
console.log(calculateSeverancePay({
  startDate: "2020-01-01", endDate: "2024-12-31",
  last3MonthsSalaries: [3_000_000, 3_000_000, 3_000_000],
  annualBonus: 2_400_000, annualLeaveAllowance: 300_000,
}));

console.log("\n=== 종합소득세 (종합소득금액 5,000만, 공제 200만) ===");
console.log(calculateComprehensiveTax({ comprehensiveIncomeAmount: 50_000_000, totalDeductions: 2_000_000 }));

console.log("\n=== 연봉↔시급 변환 (연봉 3,600만, 주 40h) ===");
console.log(convertSalary(36_000_000, "annual", 40));

console.log("\n=== 일용직 세금 (일급 15만) ===");
console.log("tax:", won(calculateDailyWorkerTax(150_000)));

console.log("\n=== 연차 (2020-01-01 입사) ===");
console.log("연차:", calculateAnnualLeave("2020-01-01"), "일");

console.log("\n=== 법인세 (과표 10억) ===");
console.log(calculateCorporateTax(1_000_000_000));
