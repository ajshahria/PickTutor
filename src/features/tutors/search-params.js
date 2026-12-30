import { DAYS, LEVELS, SORTS, SUBJECTS, TIMES } from '@/lib/options';

const oneOf = (options) => (value) => options.includes(value);
const wholeNumber = (max) => (value) => /^\d{1,3}$/.test(value) && Number(value) >= 1 && Number(value) <= max;

const rules = {
  q: (value) => value.trim().length > 0 && value.length <= 60,
  subject: oneOf(SUBJECTS),
  level: oneOf(LEVELS),
  mode: oneOf(['online', 'in-person']),
  city: (value) => value.trim().length > 0 && value.length <= 60,
  maxPrice: wholeNumber(500),
  day: wholeNumber(DAYS.length),
  time: oneOf(Object.keys(TIMES)),
  trial: oneOf(['1']),
  sort: oneOf(Object.keys(SORTS)),
  page: wholeNumber(500),
};

/** Keeps only filters we know, so an edited address never breaks the page. */
export const readFilters = (params) =>
  Object.fromEntries(Object.entries(rules).filter(([key, valid]) => typeof params[key] === 'string' && valid(params[key])).map(([key]) => [key, params[key]]));

export const toQuery = (filters) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value)).toString();
  return query ? `?${query}` : '';
};
