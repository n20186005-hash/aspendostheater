import records from './nearby-ratings.json';

interface GoogleSnapshot {
  cid: string;
  stars: number;
  count?: number;
  viewed: string;
}

const googleSnapshots: Partial<Record<string, GoogleSnapshot>> = records;

export function nearbyGoogleSnapshot(slug: string) {
  return googleSnapshots[slug];
}

export function nearbyGooglePlace(slug: string) {
  const snapshot = nearbyGoogleSnapshot(slug);
  return snapshot && `https://www.google.com/maps?cid=${snapshot.cid}`;
}
