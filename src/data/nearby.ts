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
  // TÜRÇEV beach record 2212. The postal address alone resolves inland.
  if (place.slug === 'sorgun-halk-plaji') return 'https://www.google.com/maps/search/?api=1&query=36.752909%2C31.442462';
  // Riverside landmark for the observation area, never the restricted ringing station.
  if (place.slug === 'bogazkent-kus-cenneti') return 'https://www.google.com/maps/search/?api=1&query=Bo%C4%9Fazkent%20%C4%B0skelesi%2C%20Serik&query_place_id=ChIJp1ddDqtmwxQRCpfnEhTtfPI';
  if (place.slug === 'oluk-kopru') {
    // The bridge shares its coordinates with the separately named rafting start.
    return 'https://www.google.com/maps/search/?api=1&query=37.191973%2C31.181033';
  }
  return nearbyGooglePlace(place.slug) ?? mapSearch(place.tr.name, `${place.area}, ${place.district}, Antalya`);
}
