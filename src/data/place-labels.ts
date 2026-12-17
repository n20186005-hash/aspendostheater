import type { Locale } from "../i18n";

const organisations: Record<string, [string, string]> = {
  "Doğa Koruma ve Milli Parklar 6. Bölge Müdürlüğü": [
    "Nature Conservation and National Parks, Regional Directorate 6",
    "Regionaldirektion 6 für Naturschutz und Nationalparks",
  ],
  "Doğa Koruma ve Milli Parklar Genel Müdürlüğü": [
    "General Directorate of Nature Conservation and National Parks",
    "Generaldirektion für Naturschutz und Nationalparks",
  ],
  "T.C. Kültür ve Turizm Bakanlığı · Side Müzesi Müdürlüğü": [
    "Ministry of Culture and Tourism · Side Museum Directorate",
    "Ministerium für Kultur und Tourismus · Museumsdirektion Side",
  ],
  "T.C. Kültür ve Turizm Bakanlığı · Antalya Müzesi Müdürlüğü": [
    "Ministry of Culture and Tourism · Antalya Museum Directorate",
    "Ministerium für Kultur und Tourismus · Museumsdirektion Antalya",
  ],
  "T.C. Kültür ve Turizm Bakanlığı · TURAŞ": [
    "Ministry of Culture and Tourism · TURAŞ",
    "Ministerium für Kultur und Tourismus · TURAŞ",
  ],
  "Antalya Büyükşehir Belediyesi": [
    "Antalya Metropolitan Municipality",
    "Großstadtverwaltung Antalya",
  ],
  "Manavgat Belediyesi": ["Manavgat Municipality", "Stadtverwaltung Manavgat"],
  "Serik Belediyesi": ["Serik Municipality", "Stadtverwaltung Serik"],
};
export function organisation(name: string, locale: Locale) {
  return locale === "tr"
    ? name
    : (organisations[name]?.[locale === "en" ? 0 : 1] ?? name);
}

const captions: Record<string, [string, string, string]> = {
  "eurymedon-koprusu": [
    "Köprüçay üzerindeki taş kemerler",
    "Stone arches over the Köprüçay",
    "Steinbögen über dem Köprüçay",
  ],
  sillyon: ["Antik kent kapısı", "Ancient city gate", "Antikes Stadttor"],
  "land-of-legends": [
    "Hyper Coaster rayları",
    "Hyper Coaster track",
    "Schienen des Hyper Coasters",
  ],
  "apollon-tapinagi": [
    "Deniz kıyısındaki sütunlar",
    "Columns beside the sea",
    "Säulen am Meer",
  ],
  lyrbe: [
    "Ağaçlar arasındaki taş yapılar",
    "Stone buildings among the trees",
    "Steinbauten zwischen Bäumen",
  ],
  selge: [
    "Tiyatronun taş oturma sıraları",
    "Stone seating in the theatre",
    "Steinerne Sitzreihen des Theaters",
  ],
  "oluk-kopru": [
    "Kanyon üzerindeki tek kemer",
    "Single arch over the gorge",
    "Einzelner Bogen über der Schlucht",
  ],
  "tazi-kanyonu": [
    "Dik kayalıklar arasındaki vadi",
    "Valley between steep cliffs",
    "Tal zwischen steilen Felswänden",
  ],
  "oymapinar-baraji": [
    "Baraj gövdesi ve göl",
    "Dam wall and reservoir",
    "Staumauer und Stausee",
  ],
  "altinbesik-magarasi": [
    "Mağara ağzındaki tekneler",
    "Boats at the cave mouth",
    "Boote am Höhleneingang",
  ],
  "alara-kalesi": [
    "Vadiden kalenin bulunduğu tepeye bakış",
    "View from the valley towards the castle hill",
    "Blick vom Tal zum Burgberg",
  ],
  "yukari-duden": [
    "Ağaçların arasından dökülen su",
    "Cascades among trees",
    "Wasserfälle zwischen Bäumen",
  ],
  "asagi-duden": [
    "Falezden denize düşen su",
    "Water plunging over the cliff into the sea",
    "Wassersturz über die Klippe ins Meer",
  ],
  sandland: [
    "Açık havada kum heykeller",
    "Outdoor sand sculptures",
    "Sandskulpturen im Freien",
  ],
  "hadrian-kapisi": [
    "Antik kapının kemerleri",
    "Arches of the ancient gate",
    "Bögen des antiken Tors",
  ],
  "hidirlik-kulesi": [
    "Kare kaide ve yuvarlak kule",
    "Round tower on a square base",
    "Rundturm auf quadratischem Sockel",
  ],
  "yivli-minare": [
    "Ağaçların üzerinde yivli tuğla minare",
    "Fluted brick minaret above the trees",
    "Gerilltes Backsteinminarett über den Bäumen",
  ],
  "karain-magarasi": [
    "Mağaranın kaya duvarları",
    "Rock walls inside the cave",
    "Felswände in der Höhle",
  ],
  termessos: [
    "Dağların önünde antik tiyatro",
    "Ancient theatre against the mountains",
    "Antikes Theater vor Bergkulisse",
  ],
  "evdir-han": [
    "Hanın taş tonozları",
    "Stone vaults of the caravanserai",
    "Steingewölbe der Karawanserei",
  ],
  "kirkgoz-han": [
    "Avlu ve kemerli geçitler",
    "Courtyard and archways",
    "Hof und Bogengänge",
  ],
  "antalya-saat-kulesi": [
    "Taş kulenin saat kadranı",
    "Clock face on the stone tower",
    "Zifferblatt am Steinturm",
  ],
  "tekeli-mehmet-pasa-camii": [
    "Caminin kubbeleri ve minaresi",
    "Mosque domes and minaret",
    "Kuppeln und Minarett der Moschee",
  ],
  "kaleici-yat-limani": [
    "Gece limandaki tekneler",
    "Boats in the harbour at night",
    "Boote bei Nacht im Hafen",
  ],
  "konyaalti-plaji": [
    "Kıyı şeridi ve dağlar",
    "Shoreline and mountains",
    "Küstenlinie und Berge",
  ],
  "lara-plaji": [
    "Kum kıyı ve açık deniz",
    "Sand and open sea",
    "Sandstrand und offenes Meer",
  ],
  "belek-halk-plaji": [
    "Kumsaldaki gölgelikler",
    "Sun canopies on the sand",
    "Sonnendächer am Sandstrand",
  ],
  "bogazkent-halk-plaji": [
    "Denize giden yaya yolu",
    "Footpath towards the sea",
    "Fußweg zum Meer",
  ],
  titreyengol: [
    "Göl kıyısındaki sazlık",
    "Reeds along the lake",
    "Schilf am Seeufer",
  ],
  "kadriye-halk-plaji": [
    "Şemsiye ve şezlong sıraları",
    "Rows of parasols and loungers",
    "Reihen von Sonnenschirmen und Liegen",
  ],
  "colakli-halk-plaji": [
    "Sahilde şezlonglar ve yürüyüş yolu",
    "Loungers and walkway on the shore",
    "Liegen und Weg am Ufer",
  ],
  "kizilot-halk-plaji": [
    "Belediye plajının giriş tabelası",
    "Entrance sign for the municipal beach",
    "Eingangsschild zum Gemeindestrand",
  ],
  "ulualan-mesire-alani": [
    "Ağaçlar arasındaki piknik alanı",
    "Picnic area among the trees",
    "Picknickbereich zwischen Bäumen",
  ],
  "manavgat-kent-muzesi": [
    "Müzenin bahçesi ve girişi",
    "Museum garden and entrance",
    "Museumsgarten und Eingang",
  ],

  "korkut-camii": [
    "Kesik Minare’nin onarım öncesi görünümü",
    "The Kesik Minare before restoration",
    "Das Kesik Minare vor der Restaurierung",
  ],
  "zeytintasi-magarasi": [
    "Mağaranın dış girişi",
    "Exterior of the cave entrance",
    "Außenansicht des Höhleneingangs",
  ],
  "gundogdu-halk-plaji": [
    "Belediye plajının açılış töreni",
    "Opening ceremony at the municipal beach",
    "Eröffnungsfeier am Gemeindestrand",
  ],
  "sorgun-halk-plaji": [
    "Tesisin giriş yolu",
    "Approach to the beach facilities",
    "Zugang zur Strandanlage",
  ],
  "sorgun-halk-plaji-detail": [
    "Ağaçların altındaki dinlenme alanı",
    "Seating area under the trees",
    "Sitzplätze unter Bäumen",
  ],
  "belek-halk-plaji-detail": [
    "Ağaçların altındaki şezlonglar",
    "Sun loungers under the trees",
    "Liegen unter Bäumen",
  ],
  "bogazkent-halk-plaji-detail": [
    "Cankurtaran kulesi",
    "Lifeguard tower",
    "Rettungsturm",
  ],
  "titreyengol-detail": [
    "Göl kenarındaki yürüyüş yolu",
    "Lakeside path",
    "Uferweg",
  ],
  "bogazkent-kus-cenneti": [
    "Boğazkent sulak alanı ve sazlıklar",
    "Wetlands and reed beds in Boğazkent",
    "Feuchtgebiet und Schilfgürtel in Boğazkent",
  ],
  "evrenseki-halk-plaji": [
    "Plajdaki erişim rampası",
    "Access ramp on the beach",
    "Zugangsrampe am Strand",
  ],
  "side-muzesi": ["Hygieia heykeli", "Statue of Hygieia", "Statue der Hygieia"],
  "karaalioglu-parki": [
    "İşçi ve Oğlu heykeli ve körfez",
    "Worker and Son monument overlooking the gulf",
    "Denkmal „Arbeiter und Sohn“ über der Bucht",
  ],
  "side-antik-kenti": ["Vespasianus Kapısı", "Vespasian Gate", "Vespasianstor"],
};
export function photoLabel(slug: string, name: string, locale: Locale) {
  const caption = captions[slug]?.[{ tr: 0, en: 1, de: 2 }[locale]];
  return caption ? name + " — " + caption : name;
}
