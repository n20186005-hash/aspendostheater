import { localeHref, type Locale } from '../i18n';
import { nearbyGooglePlace } from './nearby-ratings';
import records from './nearby-places.json';

export const places = records;
export type NearbyPlace = (typeof places)[number];

export const nearbyTitles = {
  tr: 'Aspendos çevresinde gezilecek yerler',
  en: 'Places to visit near Aspendos',
  de: 'Ausflugsziele rund um Aspendos',
};

export const existingPlaces = {
  perge: { district: 'Aksu', tr: 'Perge Antik Kenti', en: 'Perge Ancient City', de: 'Antike Stadt Perge' },
  'kursunlu-selalesi': { district: 'Aksu', tr: 'Kurşunlu Şelalesi Tabiat Parkı', en: 'Kurşunlu Waterfall Nature Park', de: 'Naturpark Kurşunlu-Wasserfall' },
  'koprulu-kanyon': { district: 'Manavgat', tr: 'Köprülü Kanyon Milli Parkı', en: 'Köprülü Canyon National Park', de: 'Nationalpark Köprülü-Schlucht' },
  'manavgat-selalesi': { district: 'Manavgat', tr: 'Manavgat Şelalesi', en: 'Manavgat Waterfall', de: 'Manavgat-Wasserfall' },
};

export function nearbyHref(locale: Locale, slug?: string) {
  return localeHref(locale, slug ? `/nearby/${slug}/` : '/nearby/');
}

export function mapSearch(place: string, district: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${district}, Türkiye`)}`;
}

export function attractionMap(place: NearbyPlace) {
  if (place.slug === 'oluk-kopru') {
    // The bridge shares its coordinates with the separately named rafting start.
    return 'https://www.google.com/maps/search/?api=1&query=37.19197%2C31.18103';
  }
  return nearbyGooglePlace(place.slug) ?? mapSearch(place.tr.name, `${place.area}, ${place.district}, Antalya`);
}
