import { localeHref, type Locale } from '../i18n';

export const coastalStops = [
  'belek-halk-plaji',
  'bogazkent-halk-plaji',
  'bogazkent-kus-cenneti',
  'gundogdu-halk-plaji',
  'sorgun-halk-plaji',
  'titreyengol',
];

export const coastalConnections = ['eurymedon-koprusu', 'side-antik-kenti', 'selge', 'tazi-kanyonu'];

export const coastalRoute = {
  tr: {
    title: 'Belek’ten Titreyengöl’e kıyı rotası',
    description: 'Belek, Boğazkent, Gündoğdu ve Sorgun’da halk plajlarını, Köprüçay sulak alanını ve Titreyengöl yürüyüşünü birleştirin.',
    transport: 'Duraklar arasında araç kullanın. Boğazkent’ten Gündoğdu’ya geçiş için iç kesimden D400’e dönün. Kısa yürüyüşleri plaj girişlerinde ve göl kenarında yapın.',
    sequence: 'Batıdan doğuya duraklar',
    inland: 'Antik kent ve kanyon bağlantıları',
    inlandNote: 'Serik’te Aspendos ve tarihî köprüyü aynı geziye ekleyin. Gündoğdu’dan sonra Side yarımadasına uğrayın. Selge, Tazı ve Köprülü Kanyon için ayrı bir iç kesim gezisi planlayın.',
  },
  en: {
    title: 'Coastal route from Belek to Titreyengöl',
    description: 'Link the public beaches at Belek, Boğazkent, Gündoğdu and Sorgun with the Köprüçay wetlands and the walk at Titreyengöl.',
    transport: 'Drive between stops. From Boğazkent, return inland to the D400 for Gündoğdu. Save the short walks for the beach approaches and the lake.',
    sequence: 'Stops from west to east',
    inland: 'Ancient cities and canyon trips',
    inlandNote: 'Pair Aspendos with its historic bridge in Serik. After Gündoğdu, detour to the Side peninsula. Set aside a separate inland trip for Selge, Tazı and Köprülü Canyon.',
  },
  de: {
    title: 'Küstenroute von Belek bis Titreyengöl',
    description: 'Verbinden Sie die öffentlichen Strände von Belek, Boğazkent, Gündoğdu und Sorgun mit dem Feuchtgebiet am Köprüçay und dem Uferweg am Titreyengöl.',
    transport: 'Fahren Sie zwischen den Stationen mit dem Auto. Kehren Sie von Boğazkent für die Weiterfahrt nach Gündoğdu ins Landesinnere auf die D400 zurück. Kurze Spaziergänge bieten sich an den Strandzugängen und am See an.',
    sequence: 'Stationen von West nach Ost',
    inland: 'Antike Städte und Schluchten',
    inlandNote: 'Verbinden Sie in Serik Aspendos mit seiner historischen Brücke. Machen Sie nach Gündoğdu einen Abstecher auf die Halbinsel von Side. Planen Sie für Selge, Tazı und die Köprülü-Schlucht einen eigenen Ausflug ins Landesinnere.',
  },
};

export function coastalHref(locale: Locale) {
  return localeHref(locale, '/nearby/belek-titreyengol-route/');
}
