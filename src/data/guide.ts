import { locales, localeHref, type Locale } from "../i18n";
import {
  existingPlaces,
  places,
  nearbyHref,
  attractionMap,
  mapSearch,
} from "./nearby";
import { nearbyGooglePlace } from "./nearby-ratings";
import { plans, profiles } from "./guide-plans.json";
import { perge } from "../content/perge";
import coastal from "./coastal-guide-details.json";

export function guide(slug: string, locale: Locale) {
  const i = locales.indexOf(locale);
  const t = (tr: string, en: string, de: string) => [tr, en, de][i]!;
  const entry = (key: string) => {
    const place = places.find((p) => p.slug === key);
    const other = existingPlaces[key as keyof typeof existingPlaces];
    const name = place?.[locale].name ?? other[locale];
    const area = place ? place.area + " · " + place.district : other.district;
    const href = place
      ? nearbyHref(locale, key)
      : localeHref(locale, "/" + key + "/");
    const map = place
      ? attractionMap(place)
      : (nearbyGooglePlace(key) ??
        (key === "kursunlu-selalesi"
          ? "https://www.google.com/maps?cid=2263249630360251084"
          : mapSearch(other.tr, other.district + ", Antalya")));
    return { name, area, href, map, place };
  };
  const here = entry(slug);
  const plan = plans[slug as keyof typeof plans];
  const next = entry(plan.next);
  const nextPlan = plans[plan.next as keyof typeof plans];
  const [when, fit, care] = profiles[plan.profile as keyof typeof profiles].map(
    (row) => row[i],
  );
  const closed = plan.time === "—";
  const time = closed
    ? t("Yeniden açılıştan sonra", "After reopening", "Nach Wiedereröffnung")
    : plan.time + t(" dakika", " minutes", " Minuten");
  const title = t(
    here.name + " gezisi: Neler yapılır?",
    "Things to Do at " + here.name,
    here.name + " – Was gibt es zu entdecken?",
  );
  const nav = [
    t("Görülecekler", "Highlights", "Höhepunkte"),
    t("Rota", "Itinerary", "Route"),
    t("Ziyaret", "Plan a visit", "Besuch"),
    t("Sık sorulan sorular", "Frequently asked questions", "Häufige Fragen"),
  ];
  const old = coastal[slug as keyof typeof coastal]?.[locale];
  const extra = old
    ? [{ question: old.question, answer: old.answer }, ...old.extraFaq]
    : slug === "perge"
      ? perge[locale].sections[5].map((s) => ({
          question: s.slice(0, s.indexOf("?") + 1),
          answer: s.slice(s.indexOf("?") + 1).trim(),
        }))
      : [];
  if ("qa" in plan)
    extra.push({ question: plan.qa[i * 2]!, answer: plan.qa[i * 2 + 1]! });
  const local = here.place?.[locale];
  const direct =
    local?.route ??
    (
      {
        perge: t(
          "Aksu’da Perge Caddesi’nden örenyerine gidin. Stadyumdan sütunlu caddeye geçin.",
          "Approach via Perge Caddesi in Aksu. Walk from the stadium towards the colonnaded street.",
          "Fahren Sie über die Perge Caddesi in Aksu zum Gelände. Gehen Sie vom Stadion zur Säulenstraße.",
        ),
        "kursunlu-selalesi": t(
          "Aksu’da tabiat parkı girişini seçin. İnişten önce açık patikayı sorun.",
          "Use the nature park entrance in Aksu. Ask which woodland path is open before descending.",
          "Wählen Sie den Naturparkeingang in Aksu. Fragen Sie vor dem Abstieg nach dem offenen Waldweg.",
        ),
        "koprulu-kanyon": t(
          "Kıyı yolundan Taşağıl ve Beşkonak yönüne dönün. Önce açık seyir alanını bulun.",
          "Turn inland towards Taşağıl and Beşkonak. Start at an open river viewpoint.",
          "Biegen Sie Richtung Taşağıl und Beşkonak ab. Beginnen Sie an einem offenen Aussichtspunkt am Fluss.",
        ),
        "manavgat-selalesi": t(
          "Sarılar’daki şelale girişine gidin. İlk platformdan nehrin iki kıyısını bulun.",
          "Use the waterfall entrance at Sarılar. Look for both banks from the first platform.",
          "Nehmen Sie den Wasserfallzugang in Sarılar. Suchen Sie von der ersten Plattform beide Ufer.",
        ),
      } as Record<string, string>
    )[slug]!;
  const look = plan.look[i],
    experience = plan.experience[i];
  const [first, ...rest] = direct.split(
    /(?<!No\.|Nr\.|85\.|4517\.)(?<=\.)\s+(?=\p{Lu})/u,
  );
  const minutes = Number(plan.time.split("–")[0]);
  const pace = closed
    ? experience
    : minutes >= 150
      ? t(
          "Yarım gün ayırın. Önce ana bölümü gezin, moladan sonra kalan süreye göre ikinci durağı seçin.",
          "Reserve at least half a day. Finish the main visit and take a break before deciding on another stop.",
          "Halten Sie mindestens einen halben Tag frei. Entscheiden Sie nach dem Hauptbesuch und einer Pause über ein weiteres Ziel.",
        )
      : minutes >= 45
        ? t(
            "Kısa gezi için ilk bölüme odaklanın. Ayrıntıları incelemek ve mola vermek için üst sınırı seçin.",
            "Use the shorter estimate for the first part of the route. Allow the longer one for details and a break.",
            "Die kürzere Zeit reicht für den ersten Abschnitt. Planen Sie für Details und eine Pause die längere Dauer ein.",
          )
        : t(
            "İlk bakış için kısa süre yeter. İkinci bir açı ve fotoğraf için biraz daha kalın.",
            "The shorter stop covers the main view. Stay longer for a second angle and photographs.",
            "Die kurze Variante reicht für den Hauptblick. Für einen zweiten Blickwinkel und Fotos lohnt mehr Zeit.",
          );
  const walk = [
    "side-antik-kenti",
    "side-muzesi",
    "apollon-tapinagi",
    "hadrian-kapisi",
    "hidirlik-kulesi",
    "yivli-minare",
    "korkut-camii",
    "karaalioglu-parki",
    "antalya-saat-kulesi",
    "tekeli-mehmet-pasa-camii",
    "kaleici-yat-limani",
    "lara-plaji",
    "sandland",
  ].includes(slug);
  const link = closed
    ? t(
        "Açılışı beklerken",
        "While the cave is closed",
        "Während der Schließung",
      )
    : walk
      ? t("Yürüyerek devam edin", "Continue on foot", "Weiter zu Fuß")
      : t(
          "Ayrı bir yolculukla",
          "Allow a separate transfer",
          "Mit eigener Anfahrt",
        );
  const q = [
    [
      t(
        "Haritada hangi adı aramalıyım?",
        "What name should I search for locally?",
        "Welchen Namen suche ich vor Ort?",
      ),
      (here.place?.tr.name ??
        existingPlaces[slug as keyof typeof existingPlaces].tr) +
        " · " +
        here.area +
        " · Antalya",
    ],
    [
      t("Nereden başlamalıyım?", "Where should I start?", "Wo beginne ich?"),
      first,
    ],
    [
      t(
        "İlk bakışta neyi kaçırabilirim?",
        "What is easy to miss at first glance?",
        "Was übersieht man leicht?",
      ),
      old ? look : (local?.highlight ?? look),
    ],
    [
      t(
        "Ne zaman gitmek daha iyi?",
        "When should I go?",
        "Wann lohnt sich der Besuch?",
      ),
      when,
    ],
    [
      t(
        "Sürem kısıtlıysa ne yapmalıyım?",
        "What if I only have a short time?",
        "Was lohnt sich bei wenig Zeit?",
      ),
      closed ? look : time + ". " + pace,
    ],
    [
      t(
        "Gezide nelere dikkat etmeliyim?",
        "What should I watch out for?",
        "Worauf sollte ich achten?",
      ),
      care,
    ],
    [
      t(
        "Hangi deneyimi önerirsiniz?",
        "What is one experience to try?",
        "Welches Erlebnis empfiehlt sich?",
      ),
      experience,
    ],
    [
      t(
        "Sonraki durak için ne kadar süre gerekir?",
        "How long should I allow for the next stop?",
        "Wie lange dauert der nächste Halt?",
      ),
      next.name +
        " · " +
        nextPlan.time +
        t(
          " dakika, yol hariç.",
          " minutes, excluding travel.",
          " Minuten ohne Anfahrt.",
        ),
    ],
    [
      t(
        "Bu gezi kimler için uygun?",
        "Who will enjoy this visit?",
        "Für wen eignet sich der Besuch?",
      ),
      fit,
    ],
    [
      t(
        "İlk duraktan sonra nasıl ilerlemeliyim?",
        "Which way after the approach?",
        "Wie geht es nach der Ankunft weiter?",
      ),
      rest.join(" ") || look,
    ],
    [
      t(
        "İki durağı nasıl birleştirebilirim?",
        "How do I connect the two stops?",
        "Wie verbinde ich beide Ziele?",
      ),
      link + " → " + next.name + " · " + next.area,
    ],
    [
      t(
        "İkinci durakta ne görebilirim?",
        "What can I see at the second stop?",
        "Was sehe ich am zweiten Ziel?",
      ),
      nextPlan.look[i],
    ],
  ];
  const pool = [
    ...extra,
    ...q.map(([question, answer]) => ({ question, answer })),
  ];
  const faq = pool
    .filter(
      (item, j) =>
        pool.findIndex((other) => other.answer === item.answer) === j,
    )
    .slice(0, 12);
  if (faq.length !== 12) throw new Error(slug + " " + locale);
  return {
    ...here,
    title,
    nav,
    t,
    look,
    experience,
    first,
    rest: rest.join(" "),
    direct,
    when,
    fit,
    care,
    pace,
    time,
    closed,
    link,
    next,
    nextLook: nextPlan.look[i],
    faq,
  };
}
export type Guide = ReturnType<typeof guide>;
