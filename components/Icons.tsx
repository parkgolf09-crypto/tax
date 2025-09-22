
import React from 'react';

// Common props for outline icons
const outlineIconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// --- NanoBanana Style Menu Icons ---

export const EarnedIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F0F4FF"/>
<path d="M50 85V70" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<rect x="40" y="55" width="20" height="15" rx="3" fill="#A0AEC0"/>
<path d="M57 55C59.2091 55 61 53.2091 61 51C61 48.7909 59.2091 47 57 47C54.7909 47 53 48.7909 53 51C53 53.2091 54.7909 55 57 55Z" fill="#4A5568"/>
<path d="M43 55C45.2091 55 47 53.2091 47 51C47 48.7909 45.2091 47 43 47C40.7909 47 39 48.7909 39 51C39 53.2091 40.7909 55 43 55Z" fill="#4A5568"/>
<rect x="46" y="45" width="8" height="10" fill="#CBD5E0"/>
<path d="M65 30L50 15L35 30V40H65V30Z" fill="#F6AD55"/>
<rect x="30" y="80" width="40" height="5" rx="2.5" fill="#718096"/>
<path d="M25 60H35L40 50L30 40L25 45V60Z" fill="#A0AEC0"/>
<path d="M20 70L40 40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
</svg>
);
export const FourMajorInsurancesIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FFF5F5"/>
<path d="M42 80C42 74.4772 46.4772 70 52 70C57.5228 70 62 74.4772 62 80" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<circle cx="52" cy="45" r="10" fill="#F6AD55"/>
<rect x="47" y="55" width="10" height="15" fill="#A0AEC0"/>
<path d="M25 25L70 70" stroke="#C53030" strokeWidth="4" strokeLinecap="round"/>
<path d="M35 25L80 70" stroke="#C53030" strokeWidth="4" strokeLinecap="round"/>
<path d="M45 25L90 70" stroke="#C53030" strokeWidth="4" strokeLinecap="round"/>
<path d="M55 25L100 70" stroke="#C53030" strokeWidth="4" strokeLinecap="round"/>
<path d="M20 65C20 62.2386 22.2386 60 25 60H35L40 80H25C22.2386 80 20 77.7614 20 75V65Z" fill="#F6AD55"/>
</svg>
);
export const CorporateTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E2E8F0"/>
<rect x="30" y="50" width="40" height="35" rx="5" fill="#A0AEC0"/>
<circle cx="50" cy="35" r="15" fill="#F7FAFC"/>
<circle cx="45" cy="35" r="3" fill="#4A5568"/>
<circle cx="55" cy="35" r="3" fill="#4A5568"/>
<path d="M45 42C46.6667 44 53.3333 44 55 42" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
<text x="50" y="25" fontFamily="sans-serif" fontSize="18" fill="#4A5568" textAnchor="middle" fontWeight="bold">법</text>
</svg>
);
export const ComprehensiveIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E6FFFA"/>
<circle cx="50" cy="50" r="15" fill="#4FD1C5"/>
<path d="M20 20L40 40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 20L60 40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M20 80L40 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 80L60 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 20V40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 80V60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M20 50H40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 50H60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
</svg>
);
export const ComprehensiveIncomeSurtaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FEFCBF"/>
<circle cx="50" cy="50" r="15" fill="#F6E05E"/>
<path d="M20 20L40 40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 20L60 40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M20 80L40 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 80L60 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 20V35" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 80V65" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M20 50H35" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M80 50H65" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 42V52" stroke="#4A5568" strokeWidth="6" strokeLinecap="round"/>
<circle cx="50" cy="58" r="3" fill="#4A5568"/>
</svg>
);
export const StockTransferTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F0FFF4"/>
<path d="M20 80L35 60L50 70L70 40L80 50" stroke="#48BB78" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M65 50C65 58.2843 58.2843 65 50 65C41.7157 65 35 58.2843 35 50C35 41.7157 41.7157 35 50 35" stroke="#A0AEC0" strokeWidth="4"/>
<path d="M45 45H55V55H45V45Z" fill="#F7FAFC"/>
<circle cx="50" cy="50" r="3" fill="#A0AEC0"/>
<path d="M40 40L35 35" stroke="#A0AEC0" strokeWidth="2" strokeLinecap="round"/>
<path d="M60 40L65 35" stroke="#A0AEC0" strokeWidth="2" strokeLinecap="round"/>
</svg>
);
export const CapitalGainsTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EBF4FF"/>
<path d="M70 50C70 58.2843 63.2843 65 55 65C46.7157 65 40 58.2843 40 50C40 41.7157 46.7157 35 55 35" stroke="#A0AEC0" strokeWidth="4"/>
<path d="M50 45H60V55H50V45Z" fill="#F7FAFC"/>
<circle cx="55" cy="50" r="3" fill="#A0AEC0"/>
<path d="M45 40L40 35" stroke="#A0AEC0" strokeWidth="2" strokeLinecap="round"/>
<path d="M65 40L70 35" stroke="#A0AEC0" strokeWidth="2" strokeLinecap="round"/>
<circle cx="35" cy="70" r="10" fill="#F6AD55"/>
<path d="M30 75H40" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
<path d="M35 60V65" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
<path d="M25 60L45 80" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
</svg>
);
export const SeveranceIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FFF5F7"/>
<path d="M25 85H75V25H55L45 15H25V85Z" fill="#A0AEC0"/>
<rect x="35" y="40" width="10" height="45" fill="#718096"/>
<circle cx="60" cy="35" r="8" fill="#F6AD55"/>
<path d="M55 43H65V53H55V43Z" fill="#CBD5E0"/>
</svg>
);
export const PensionIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FAF5FF"/>
<path d="M15 80H85" stroke="#A0AEC0" strokeWidth="4" strokeLinecap="round"/>
<circle cx="20" cy="75" r="5" fill="#D6BCFA"/>
<circle cx="35" cy="65" r="8" fill="#B794F4"/>
<circle cx="55" cy="55" r="12" fill="#9F7AEA"/>
<circle cx="80" cy="45" r="15" fill="#805AD5"/>
</svg>
);
export const FinancialIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F3E8FF"/>
<rect x="20" y="40" width="25" height="40" rx="5" fill="#B794F4"/>
<rect x="25" y="45" width="15" height="10" fill="#D6BCFA"/>
<circle cx="65" cy="30" r="10" fill="#F6E05E"/>
<path d="M65 25V35" stroke="#D69E2E" strokeWidth="2" strokeLinecap="round"/>
<path d="M60 30H70" stroke="#D69E2E" strokeWidth="2" strokeLinecap="round"/>
<rect x="55" y="55" width="30" height="20" rx="3" fill="#A0AEC0"/>
<rect x="58" y="58" width="24" height="4" fill="#F7FAFC"/>
</svg>
);
export const InterestIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FFFBEB"/>
<path d="M20 80H80V50L50 30L20 50V80Z" fill="#F6E05E"/>
<rect x="30" y="80" width="10" height="10" fill="#D69E2E"/>
<rect x="60" y="80" width="10" height="10" fill="#D69E2E"/>
<circle cx="50" cy="60" r="8" fill="#F7FAFC"/>
<path d="M50 55V65" stroke="#D69E2E" strokeWidth="2" strokeLinecap="round"/>
<path d="M45 60H55" stroke="#D69E2E" strokeWidth="2" strokeLinecap="round"/>
<path d="M50 20L60 30L50 40L40 30L50 20Z" fill="#F6AD55"/>
</svg>
);
export const DividendIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FEFCBF"/>
<path d="M50 20C40 20 30 30 30 50C30 75 50 85 50 85C50 85 70 75 70 50C70 30 60 20 50 20Z" fill="#C6F6D5"/>
<path d="M50 20V15C50 12.2386 52.2386 10 55 10H60" stroke="#4A5568" strokeWidth="3" strokeLinecap="round"/>
<rect x="42" y="55" width="16" height="16" rx="3" fill="#FEEBC8"/>
<text x="50" y="68" fontFamily="sans-serif" fontSize="14" fill="#DD6B20" textAnchor="middle" fontWeight="bold">당</text>
</svg>
);
export const BusinessIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E6FFFA"/>
<circle cx="50" cy="35" r="12" fill="#F6AD55"/>
<rect x="42" y="47" width="16" height="33" rx="4" fill="#A0AEC0"/>
<path d="M42 55L35 60V80H42V55Z" fill="#718096"/>
<path d="M58 55L65 60V80H58V55Z" fill="#718096"/>
<rect x="35" y="75" width="30" height="10" fill="#4A5568"/>
</svg>
);
export const OtherIncomeTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FAF5FF"/>
<path d="M50 20C40 20 35 40 40 55C45 70 55 70 60 55C65 40 60 20 50 20Z" fill="#ED8936"/>
<rect x="48" y="50" width="4" height="30" rx="2" fill="#A0522D"/>
<path d="M30 80H70" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M40 70H60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M40 60H60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
</svg>
);
export const DailyWorkerTaxIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EDF2F7"/>
<rect x="25" y="70" width="50" height="15" rx="3" fill="#ED8936"/>
<rect x="30" y="55" width="40" height="15" rx="3" fill="#F6AD55"/>
<circle cx="50" cy="35" r="10" fill="#F6E05E"/>
<path d="M40 45V55H60V45" stroke="#A0AEC0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
);
export const IndustryCodeLookupIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EBF8FF"/>
<rect x="20" y="30" width="60" height="50" fill="#A0AEC0"/>
<rect x="45" y="15" width="10" height="15" fill="#4A5568"/>
<circle cx="50" cy="40" r="5" fill="#F6AD55"/>
<path d="M40 50H60V60H40V50Z" fill="#F7FAFC"/>
<circle cx="25" cy="70" r="3" fill="#F6E05E"/>
<circle cx="35" cy="70" r="3" fill="#F6E05E"/>
<circle cx="45" cy="70" r="3" fill="#F6E05E"/>
<circle cx="55" cy="70" r="3" fill="#F6E05E"/>
<circle cx="65" cy="70" r="3" fill="#F6E05E"/>
<circle cx="75" cy="70" r="3" fill="#F6E05E"/>
</svg>
);
export const HealthInsuranceIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F0FFF4"/>
<path d="M50 15L25 30L30 50L20 70L40 85L60 85L80 70L70 50L75 30L50 15Z" fill="#68D391"/>
<path d="M40 45C42.7614 45 45 42.7614 45 40C45 37.2386 42.7614 35 40 35C37.2386 35 35 37.2386 35 40C35 42.7614 37.2386 45 40 45Z" fill="#FFF5F5"/>
<path d="M60 40C62.7614 40 65 37.7614 65 35C65 32.2386 62.7614 30 60 30C57.2386 30 55 32.2386 55 35C55 37.7614 57.2386 40 60 40Z" fill="#FFF5F5"/>
<path d="M35 65C37.7614 65 40 62.7614 40 60C40 57.2386 37.7614 55 35 55C32.2386 55 30 57.2386 30 60C30 62.7614 32.2386 65 35 65Z" fill="#FFF5F5"/>
<path d="M65 70C67.7614 70 70 67.7614 70 65C70 62.2386 67.7614 60 65 60C62.2386 60 60 62.2386 60 65C60 67.7614 62.2386 70 65 70Z" fill="#FFF5F5"/>
</svg>
);
export const YearlySalaryIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E2E8F0"/>
<rect x="15" y="45" width="70" height="10" rx="5" fill="#A0AEC0"/>
<text x="50" y="75" fontFamily="sans-serif" fontSize="14" fill="#4A5568" textAnchor="middle" fontWeight="bold">YEAR</text>
</svg>
);
export const MonthlySalaryIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EBF8FF"/>
<rect x="20" y="20" width="60" height="60" rx="5" fill="#F7FAFC"/>
<rect x="20" y="20" width="60" height="10" rx="2" fill="#90CDF4"/>
<rect x="25" y="35" width="10" height="10" fill="#BEE3F8"/>
<rect x="40" y="35" width="10" height="10" fill="#BEE3F8"/>
<rect x="55" y="35" width="10" height="10" fill="#BEE3F8"/>
<rect x="70" y="35" width="10" height="10" fill="#BEE3F8"/>
<rect x="25" y="50" width="10" height="10" fill="#BEE3F8"/>
<rect x="40" y="50" width="10" height="10" fill="#BEE3F8"/>
<rect x="55" y="50" width="10" height="10" fill="#BEE3F8"/>
</svg>
);
export const HourlyWageIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EBF4FF"/>
<circle cx="50" cy="50" r="25" fill="#F7FAFC" stroke="#A0AEC0" strokeWidth="4"/>
<path d="M50 50L65 35" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 50L50 28" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<rect x="40" y="15" width="20" height="10" rx="3" fill="#A0AEC0"/>
<rect x="40" y="75" width="20" height="10" rx="3" fill="#A0AEC0"/>
</svg>
);
export const OrdinaryWageIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F0FFF4"/>
<circle cx="50" cy="40" r="10" fill="#F6AD55"/>
<rect x="45" y="50" width="10" height="20" fill="#A0AEC0"/>
<rect x="20" y="35" width="60" height="10" rx="5" fill="#718096"/>
<rect x="15" y="30" width="10" height="20" rx="3" fill="#4A5568"/>
<rect x="75" y="30" width="10" height="20" rx="3" fill="#4A5568"/>
<rect x="40" y="75" width="20" height="10" rx="2" fill="#CBD5E0"/>
<rect x="43" y="78" width="4" height="4" fill="#A0AEC0"/>
<rect x="53" y="78" width="4" height="4" fill="#A0AEC0"/>
</svg>
);
export const AverageWageIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FFF5F7"/>
<rect x="20" y="20" width="60" height="10" rx="5" fill="#A0AEC0"/>
<circle cx="50" cy="45" r="10" fill="#F6AD55"/>
<path d="M50 55L45 80" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 55L55 80" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<path d="M50 30V40" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<rect x="65" y="70" width="20" height="10" rx="2" fill="#CBD5E0"/>
<rect x="68" y="73" width="4" height="4" fill="#A0AEC0"/>
<rect x="78" y="73" width="4" height="4" fill="#A0AEC0"/>
</svg>
);
export const SeverancePayCalcIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FEFCBF"/>
<path d="M25 85H75V25H55L45 15H25V85Z" fill="#A0AEC0"/>
<rect x="35" y="40" width="10" height="45" fill="#718096"/>
<circle cx="60" cy="35" r="8" fill="#F6AD55"/>
<rect x="65" y="50" width="20" height="10" rx="2" fill="#CBD5E0"/>
<rect x="68" y="53" width="4" height="4" fill="#A0AEC0"/>
<rect x="78" y="53" width="4" height="4" fill="#A0AEC0"/>
</svg>
);
export const UnemploymentBenefitsIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E6FFFA"/>
<rect x="20" y="70" width="60" height="15" rx="5" fill="#A0AEC0"/>
<circle cx="50" cy="45" r="10" fill="#F6AD55"/>
<path d="M45 55L40 65" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<path d="M55 55L60 65" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<rect x="60" y="50" width="20" height="10" rx="2" fill="#CBD5E0"/>
<rect x="63" y="53" width="4" height="4" fill="#A0AEC0"/>
<rect x="73" y="53" width="4" height="4" fill="#A0AEC0"/>
</svg>
);
export const ShutdownAllowanceIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FAF5FF"/>
<path d="M20 85H80V40H20V85Z" fill="#D6BCFA"/>
<path d="M15 40H85" stroke="#9F7AEA" strokeWidth="4" strokeLinecap="round"/>
<rect x="40" y="20" width="20" height="20" rx="3" fill="#B794F4"/>
<text x="50" y="68" fontFamily="sans-serif" fontSize="16" fill="#4A5568" textAnchor="middle" fontWeight="bold">CLOSE</text>
</svg>
);
export const DismissalNoticeAllowanceIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FEFCBF"/>
<circle cx="35" cy="50" r="20" fill="#F6E05E"/>
<text x="70" y="65" fontFamily="sans-serif" fontSize="30" fill="#4A5568" textAnchor="middle" fontWeight="bold">GO</text>
</svg>
);
export const AnnualLeaveIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#E6FFFA"/>
<rect x="15" y="45" width="70" height="10" rx="5" fill="#A0AEC0"/>
<circle cx="50" cy="40" r="8" fill="#F6AD55"/>
<path d="M50 48V60" stroke="#718096" strokeWidth="4" strokeLinecap="round"/>
<text x="50" y="75" fontFamily="sans-serif" fontSize="14" fill="#4A5568" textAnchor="middle" fontWeight="bold">YEAR</text>
</svg>
);
export const AnnualLeaveAllowanceIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#EBF8FF"/>
<circle cx="35" cy="40" r="15" fill="#F7FAFC" stroke="#A0AEC0" strokeWidth="4"/>
<text x="35" y="45" fontFamily="sans-serif" fontSize="12" fill="#4A5568" textAnchor="middle" fontWeight="bold">YEAR</text>
<path d="M55 80L70 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M70 80L55 60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M60 55L75 75" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
</svg>
);
export const WeeklyHolidayAllowanceIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#F0FFF4"/>
<rect x="20" y="30" width="10" height="15" fill="#CBD5E0"/>
<rect x="32" y="30" width="10" height="15" fill="#CBD5E0"/>
<rect x="44" y="30" width="10" height="15" fill="#CBD5E0"/>
<rect x="56" y="30" width="10" height="15" fill="#CBD5E0"/>
<rect x="68" y="30" width="10" height="15" fill="#CBD5E0"/>
<rect x="80" y="30" width="10" height="15" fill="#A0AEC0"/>
<rect x="20" y="50" width="60" height="30" rx="5" fill="#A0AEC0"/>
<rect x="25" y="55" width="10" height="20" fill="#4A5568"/>
<path d="M25 55L15 65" stroke="#4A5568" strokeWidth="4" strokeLinecap="round"/>
<path d="M35 55L45 45L60 45" stroke="#4A5568" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
);
export const MaternityLeaveIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FFF5F5"/>
<circle cx="50" cy="40" r="10" fill="#F6AD55"/>
<path d="M35 50H65V60C65 73.8071 53.8071 85 40 85H35V50Z" fill="#FED7D7"/>
</svg>
);
export const ParentalLeaveIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FAF5FF"/>
<circle cx="65" cy="45" r="12" fill="#F6AD55"/>
<rect x="60" y="57" width="10" height="23" rx="3" fill="#A0AEC0"/>
<circle cx="35" cy="65" r="8" fill="#D6BCFA"/>
<path d="M30 73H40V80H30V73Z" fill="#B794F4"/>
<path d="M45 35L40 40" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
<path d="M50 30L45 35" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
<path d="M55 35L50 40" stroke="#4A5568" strokeWidth="2" strokeLinecap="round"/>
</svg>
);

export const SalaryConverterIcon = () => (
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="#FEEBC8"/>
<path d="M30 35H70" stroke="#DD6B20" strokeWidth="5" strokeLinecap="round"/>
<path d="M60 25L70 35L60 45" stroke="#DD6B20" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M70 65H30" stroke="#DD6B20" strokeWidth="5" strokeLinecap="round"/>
<path d="M40 55L30 65L40 75" stroke="#DD6B20" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
<text x="25" y="40" fontFamily="sans-serif" fontSize="12" fill="#9C4221" fontWeight="bold">연</text>
<text x="25" y="70" fontFamily="sans-serif" fontSize="12" fill="#9C4221" fontWeight="bold">시</text>
</svg>
);

interface IconProps {
  className?: string;
}

// --- Social Media Icons ---
export const XIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="currentColor" className={props.className ?? 'w-5 h-5 text-white'}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>;
export const ThreadsIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="currentColor" className={props.className ?? 'w-5 h-5 text-white'}><path d="M12 2.75c-5.1 0-9.25 4.15-9.25 9.25s4.15 9.25 9.25 9.25 9.25-4.15 9.25-9.25S17.1 2.75 12 2.75Zm4.2 13.55c-.5.2-1.1.3-1.7.3-1.6 0-3-1.1-3-3.1v-1.2h-1.5v-2.2h1.5v-2.8c0-1.7 1-3.2 3.1-3.2.8 0 1.5.1 2 .3l-.3 2c-.3-.1-.6-.2-1-.2-.8 0-1.3.5-1.3 1.3v2.5h2.5l-.3 2.2h-2.2v1.5c0 .8.6 1.4 1.4 1.4.4 0 .7-.1 1-.2l.3 2Z"></path></svg>;
export const InstagramIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="currentColor" className={props.className ?? 'w-5 h-5 text-white'}><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8A3.6 3.6 0 0 0 20 16.4V7.6A3.6 3.6 0 0 0 16.4 4H7.6m6.4 3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path></svg>;
export const FacebookIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="currentColor" className={props.className ?? 'w-5 h-5 text-white'}><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.49H8.078v-2.99h2.36V9.309c0-2.324 1.421-3.593 3.495-3.593.996 0 1.858.074 2.106.106v2.652h-1.583c-1.13 0-1.35.536-1.35 1.322v1.758h2.959l-.385 2.99H14.56v7.388C18.343 21.128 22 16.991 22 12z"></path></svg>;
export const KakaoTalkIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="#3C1E1E" className={props.className ?? 'w-5 h-5'}><path d="M12 2.04c-5.5 0-10 3.59-10 8.02 0 2.68 1.59 5.02 4.01 6.51L4.11 22l4.49-2.31c.85.25 1.74.39 2.66.39 5.5 0 10-3.59 10-8.02s-4.5-8.04-10-8.04z"></path></svg>;
export const BlogIcon = (props: IconProps) => <svg viewBox="0 0 24 24" fill="#FFFFFF" className={props.className ?? 'w-5 h-5'}><path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8 17.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM9.5 8H6v5h1.17c.58-1.41 1.94-2.44 3.58-2.75L10.5 8zM18 17h-5v-1.5h5V17zm0-3h-5V11h5v3zm0-4.5h-5V8h5v1.5z"></path></svg>;
export const BandIcon = (props: IconProps) => (
  <svg viewBox="0 0 512 512" fill="currentColor" className={props.className ?? 'w-6 h-6 text-white'}>
    <path d="M256,25.6C128.5,25.6,25.6,128.5,25.6,256S128.5,486.4,256,486.4,486.4,383.5,486.4,256,383.5,25.6,256,25.6ZM348.1,289.4l-93.5,93.5c-3,3-6.8,5.1-11.2,5.1a15.7,15.7,0,0,1-11.2-4.9l-58.6-58.6a15.8,15.8,0,0,1,0-22.3l93.5-93.5a15.8,15.8,0,0,1,22.3,0l58.6,58.6A15.8,15.8,0,0,1,348.1,289.4Z"/>
  </svg>
);
export const LineIcon = (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className ?? 'w-6 h-6 text-white'}>
        <path d="M22.36 7.15c-.3-.24-.71-.34-1.12-.25-1.6.35-3.14.9-4.53 1.62-.22.12-.5.06-.66-.14l-1.5-1.82c-3.1-3.75-7.5-5.32-11.97-4.4C1.04 2.5.3 3.97.63 5.43c.33 1.46 1.73 2.5 3.2 2.5.5 0 .98-.14 1.4-.4L6.6 6.6c.92-.6 1.95-.98 3.03-1.13 3.4-.48 6.83.92 8.9 3.6l1.5 1.8c.15.2.44.26.66.14 1.4-.72 2.93-1.27 4.53-1.62.4-.09.7-.36.87-.72.17-.35.14-.75-.08-1.07zM1.64 8.24c-.4 0-.78.1-1.12.3-.34.2-.58.5-.7.88-.12.38-.08.8.1 1.15.2.35.5.6.88.7.4.1.8-.02 1.15-.2l.46-.23c.3-.15.5-.43.5-.76V8.23h-.27z"/>
    </svg>
);


// --- Modal Navigation Icons ---
export const CloseIcon = () => (
    <svg {...outlineIconProps} viewBox="0 0 24 24" strokeWidth="2.5"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
);
export const BackArrowIcon = () => (
    <svg {...outlineIconProps} viewBox="0 0 24 24" className="w-5 h-5"><path d="M19 12H5m7 7l-7-7 7-7"/></svg>
);
