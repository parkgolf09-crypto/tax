export const formatNumberWithCommas = (value: string | number): string => {
  const stringValue = String(value).replace(/,/g, '');
  if (stringValue === '' || isNaN(Number(stringValue))) {
    return '';
  }
  const parts = stringValue.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
};

export const parseFormattedNumber = (value: string): number => {
  if (typeof value !== 'string') return 0;
  return Number(value.replace(/,/g, ''));
};
