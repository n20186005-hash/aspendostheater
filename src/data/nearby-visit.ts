import { type Locale } from '../i18n';

type Access = { hours?: string; admission?: string; stay: string; prep: string };

const coastalHours: Record<string, Record<Locale, string>> = {
  'belek-halk-plaji': {
    tr: 'Bakanlık tesisinin yayımladığı saatler 08.00–22.00.',
    en: 'The ministry facility lists 08:00–22:00.',
    de: 'Die Anlage des Ministeriums nennt 08:00–22:00 Uhr.',
  },
  'sorgun-halk-plaji': {
    tr: 'Bakanlık tesisinin yayımladığı saatler 08.00–18.00.',
    en: 'The ministry facility lists 08:00–18:00.',
    de: 'Die Anlage des Ministeriums nennt 08:00–18:00 Uhr.',
  },
  'bogazkent-halk-plaji': {
    tr: 'TÜRÇEV’in Mavi Bayrak sezonu 15 Mayıs–30 Eylül. Tesis saatlerini belediye duyurularından öğrenin.',
    en: 'TÜRÇEV lists the Blue Flag season as 15 May–30 September. Check municipal notices for facility hours.',
    de: 'TÜRÇEV nennt als Saison der Blauen Flagge den 15. Mai bis 30. September. Die Öffnungszeiten stehen in den Mitteilungen der Gemeinde.',
  },
};

const city = {
  tr: 'Kaleiçi’nde kalırsanız tarihi merkezdeki durakları yürüyerek birleştirebilirsiniz. Lara ve Konyaaltı konaklamalarında bu durak için ayrı bir kent içi ulaşım planlayın.',
  en: 'Stay in Kaleiçi to link the historic center’s stops on foot. From Lara or Konyaaltı, plan a separate journey into the center.',
  de: 'Von einer Unterkunft in Kaleiçi erreichen Sie die Ziele im historischen Zentrum zu Fuß. Planen Sie von Lara oder Konyaaltı eine eigene Fahrt ins Zentrum ein.',
};
const coast = {
  tr: 'Kıyı gezileri için plaja veya parka yürüyerek ulaşabileceğiniz bir konaklama seçin. Aspendos ziyareti için ayrı bir kara ulaşımı ayırın.',
  en: 'For a coastal stay, look for a base within walking distance of the beach or park. Set aside a separate overland trip for Aspendos.',
  de: 'Wählen Sie für einen Küstenaufenthalt eine Unterkunft in Gehweite zum Strand oder Park. Planen Sie für Aspendos eine eigene Fahrt ein.',
};
const inland = {
  tr: 'Geceyi kıyıda geçiriyorsanız dağ yoluna gündüz çıkın. Kısa günlerde dönüşü gün ışığına sığdırın.',
  en: 'If you stay on the coast, set out on the inland drive in daylight. On short days, leave enough time to return before dark.',
  de: 'Wenn Sie an der Küste übernachten, fahren Sie bei Tageslicht ins Hinterland. Planen Sie an kurzen Tagen genug Zeit für die Rückfahrt vor Einbruch der Dunkelheit ein.',
};
const serik = {
  tr: 'Aspendos’u sabah görmek için Serik veya Belek’te konaklamayı değerlendirin. Belkıs ve Kadriye çevresindeki duraklara ayrı ulaşım ayırın.',
  en: 'Consider Serik or Belek if you plan to see Aspendos in the morning. Arrange separate transport for stops around Belkıs and Kadriye.',
  de: 'Für einen Vormittagsbesuch in Aspendos kommen Serik oder Belek als Standort infrage. Planen Sie die Anreise zu den Zielen um Belkıs und Kadriye separat.',
};
const side = {
  tr: 'Yarımadadaki durakları yürüyerek birleştirmek için Side merkezini seçin. Manavgat’ın iç kesimlerine ayrı bir araç planlayın.',
  en: 'Base yourself in central Side to link the peninsula’s stops on foot. Arrange a separate ride for the inland Manavgat sites.',
  de: 'Übernachten Sie im Zentrum von Side, wenn Sie die Ziele auf der Halbinsel zu Fuß verbinden möchten. Für das Hinterland von Manavgat planen Sie eine eigene Fahrt ein.',
};

const terrain: Record<string, Record<Locale, string>> = {
  ruin: {
    tr: 'Su ve tabanı tutan ayakkabı alın. Kazı alanındaki bariyerlere ve işaretli yollara uyun.',
    en: 'Carry water and wear shoes with grip. Respect excavation barriers and marked paths.',
    de: 'Nehmen Sie Wasser mit und tragen Sie Schuhe mit Profil. Beachten Sie Absperrungen und markierte Wege.',
  },
  cave: {
    tr: 'Serin ve nemli zemine uygun ayakkabı seçin. Yalnızca ziyaret için açılan bölümlere girin.',
    en: 'Wear shoes suited to cool, damp surfaces. Enter only the sections open to visitors.',
    de: 'Tragen Sie Schuhe für kühle, feuchte Böden. Betreten Sie nur die freigegebenen Abschnitte.',
  },
  nature: {
    tr: 'Kayaların ve su kenarının ıslak olabileceğini hesaba katın. Açık seyir noktalarını kullanın.',
    en: 'Allow for wet rocks and surfaces by the water. Use the open viewing points.',
    de: 'Rechnen Sie am Wasser mit nassen Felsen und Wegen. Nutzen Sie die freigegebenen Aussichtspunkte.',
  },
  mosque: {
    tr: 'İbadet sırasında cemaatin geçişini açık tutun. İçeri girerken girişteki kıyafet ve fotoğraf kurallarına uyun.',
    en: 'Keep worshippers’ access clear during prayers. Follow the dress and photography rules at the entrance.',
    de: 'Halten Sie während des Gebets den Zugang für die Gemeinde frei. Beachten Sie am Eingang die Kleidungs- und Fotografieregeln.',
  },
  beach: {
    tr: 'Denize girmeden önce plaj bayraklarına ve yerel duyurulara bakın. Sahil yürüyüşü için su ve güneş koruması alın.',
    en: 'Read the beach flags and local notices before swimming. Bring water and sun protection for the shore walk.',
    de: 'Beachten Sie vor dem Baden die Strandflaggen und örtlichen Hinweise. Nehmen Sie Wasser und Sonnenschutz für den Uferspaziergang mit.',
  },
};
const urbanPrep = {
  tr: 'Giriş ve geçiş yollarını açık bırakın. Ziyaret sırasında alandaki yönlendirmeleri izleyin.',
  en: 'Keep entrances and walkways clear. Follow the signs at the site.',
  de: 'Halten Sie Eingänge und Durchgänge frei. Folgen Sie der Beschilderung vor Ort.',
};
const closed = {
  tr: 'Mağara ziyarete kapalı. Yeniden açılış duyurusu yayımlanana kadar içeriye gezi planlamayın.',
  en: 'The cave is closed to visitors. Wait for a reopening notice before planning a trip inside.',
  de: 'Die Höhle ist für Besucher geschlossen. Planen Sie den Besuch erst nach einer Wiedereröffnungsmitteilung.',
};
const openOutside = {
  tr: 'Dışarıdan bakış için meydandaki veya sokaktaki açık yaya alanını kullanın.',
  en: 'View the exterior from the open public space on the square or street.',
  de: 'Betrachten Sie das Äußere vom öffentlich zugänglichen Platz oder Straßenraum aus.',
};
const freeOutside = {
  tr: 'Sokaktan dış cepheyi görmek için bilet gerekmez.',
  en: 'There is no ticket to view the exterior from the street.',
  de: 'Für den Blick von der Straße auf die Außenfassade ist kein Ticket erforderlich.',
};

export function visitingNotes(slug: string, district: string, kind: string, locale: Locale): Access {
  const stay = slug.startsWith('side-') || slug === 'apollon-tapinagi' ? side
    : district === 'Serik' ? serik
    : ['asagi-duden', 'sandland', 'lara-plaji', 'konyaalti-plaji', 'gundogdu-halk-plaji', 'sorgun-halk-plaji', 'titreyengol'].includes(slug) ? coast
    : district === 'Muratpaşa' || district === 'Kepez' ? city : inland;
  const streetView = ['hadrian-kapisi', 'antalya-saat-kulesi', 'hidirlik-kulesi'].includes(slug);
  return {
    stay: stay[locale],
    prep: (terrain[kind] ?? urbanPrep)[locale],
    hours: coastalHours[slug]?.[locale] ?? (slug === 'zeytintasi-magarasi' ? closed[locale] : streetView ? openOutside[locale] : undefined),
    admission: streetView ? freeOutside[locale] : undefined,
  };
}
