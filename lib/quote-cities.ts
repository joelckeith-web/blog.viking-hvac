/**
 * Service cities for the quote quiz city dropdown: every city with a live
 * location page in viking-hvac.com/location-sitemap.xml (checked 2026-12-14),
 * alphabetical, plus "Other".
 */
export const QUOTE_CITIES = [
  'Ahwatukee',
  'Anthem',
  'Apache Junction',
  'Avondale',
  'Buckeye',
  'Carefree',
  'Casa Grande',
  'Cave Creek',
  'Chandler',
  'Coolidge',
  'Eloy',
  'Florence',
  'Fountain Hills',
  'Gilbert',
  'Glendale',
  'Goodyear',
  'Guadalupe',
  'Laveen',
  'Litchfield Park',
  'Marana',
  'Maricopa',
  'Mesa',
  'Oro Valley',
  'Paradise Valley',
  'Peoria',
  'Phoenix',
  'Queen Creek',
  'Sahuarita',
  'Scottsdale',
  'South Tucson',
  'Sun City',
  'Superior',
  'Surprise',
  'Tempe',
  'Tucson',
] as const;

export const CITY_OTHER = 'Other';
export const CITY_OPTIONS: string[] = [...QUOTE_CITIES, CITY_OTHER];
