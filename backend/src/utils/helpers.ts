export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const parsePrice = (priceStr: string): { min?: number; max?: number; currency: string } => {
  const result: { min?: number; max?: number; currency: string } = { currency: 'UAH' };

  if (!priceStr) return result;

  const cleanStr = priceStr.replace(/\s+/g, ' ').trim();

  if (/\$/.test(cleanStr)) result.currency = 'USD';
  else if (/€/.test(cleanStr)) result.currency = 'EUR';
  else if (/грн|UAH/i.test(cleanStr)) result.currency = 'UAH';

  const numbers = cleanStr.match(/\d+(?:[.,]\d+)?/g);
  if (numbers && numbers.length > 0) {
    const prices = numbers.map((n) => parseFloat(n.replace(',', '.')));
    result.min = Math.min(...prices);
    if (prices.length > 1) {
      result.max = Math.max(...prices);
    }
  }

  return result;
};

export const cleanText = (text: string | null | undefined): string => {
  if (!text) return '';
  return text
    .replace(/\s+/g, ' ')
    .replace(/[\n\r\t]/g, ' ')
    .trim();
};

export const parseDate = (dateStr: string): Date | null => {
  if (!dateStr) return null;

  const parsed = new Date(dateStr);
  if (!isNaN(parsed.getTime())) {
    return parsed;
  }

  const ukrainianMonths: Record<string, number> = {
    'січня': 0, 'січень': 0,
    'лютого': 1, 'лютий': 1,
    'березня': 2, 'березень': 2,
    'квітня': 3, 'квітень': 3,
    'травня': 4, 'травень': 4,
    'червня': 5, 'червень': 5,
    'липня': 6, 'липень': 6,
    'серпня': 7, 'серпень': 7,
    'вересня': 8, 'вересень': 8,
    'жовтня': 9, 'жовтень': 9,
    'листопада': 10, 'листопад': 10,
    'грудня': 11, 'грудень': 11,
  };

  const lowerStr = dateStr.toLowerCase();
  for (const [month, index] of Object.entries(ukrainianMonths)) {
    if (lowerStr.includes(month)) {
      const dayMatch = dateStr.match(/\d{1,2}/);
      const yearMatch = dateStr.match(/\d{4}/);
      if (dayMatch) {
        const year = yearMatch ? parseInt(yearMatch[0]) : new Date().getFullYear();
        return new Date(year, index, parseInt(dayMatch[0]));
      }
    }
  }

  return null;
};

export const generateSourceId = (source: string, identifier: string): string => {
  return `${source}_${identifier}`;
};
