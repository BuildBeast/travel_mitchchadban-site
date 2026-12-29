import rss from '@astrojs/rss';

/**
 * Articles with a documented, trustworthy publication date.
 *
 * 11 are the original ChronicleMeta-built chronicles that record one.
 * 29 more (28 South America–region pages plus the Granada day-trip
 * article) carry `2026-11-20` on different evidence: not editorial
 * record, but the date they first went live in production. See
 * src/lib/provenance.ts for the commit and Vercel deployment evidence.
 */
const DATED_ARTICLES = [
  {
    title: '3 Days in Seville Itinerary',
    link: '/3-days-in-seville/',
    pubDate: '2026-07-29',
    description: 'A three-day Seville route covering the Alcázar, monumental centre, Triana, the river, Plaza de España and the Setas without crossing the city twice.',
  },
  {
    title: 'Barcelona Food Guide',
    link: '/barcelona-food-guide/',
    pubDate: '2026-08-07',
    description: 'How eating in Barcelona actually works — the Catalan table, market culture, meal times, vermut, what to order, and which restaurant claims here are first-hand.',
  },
  {
    title: 'Best Areas to Stay in Barcelona',
    link: '/best-areas-to-stay-in-barcelona/',
    pubDate: '2026-08-03',
    description: 'Seven Barcelona neighbourhoods compared on noise, transport, slope and beach access — and the minutes each one quietly adds to every day.',
  },
  {
    title: 'Best Areas to Stay in Seville',
    link: '/best-areas-to-stay-in-seville/',
    pubDate: '2026-07-30',
    description: 'Six Seville neighbourhoods compared for noise, shade, walking distance and evening character, from Santa Cruz and Centro to Triana and La Macarena.',
  },
  {
    title: 'Best Day Trips from Barcelona',
    link: '/best-day-trips-from-barcelona/',
    pubDate: '2026-08-07',
    description: 'Eight Barcelona day trips assessed by time, transport and the shape of the day, from Montserrat and Girona to Tarragona, Sitges and cava country.',
  },
  {
    title: 'Best Day Trips from Seville',
    link: '/best-day-trips-from-seville/',
    pubDate: '2026-07-30',
    description: 'Seven day trips from Seville compared by the shape of the day, including Córdoba, Cádiz, Jerez, Itálica, Carmona, Granada and Ronda.',
  },
  {
    title: 'Best Things to Do in Barcelona',
    link: '/best-things-to-do-in-barcelona/',
    pubDate: '2026-08-07',
    description: 'Nineteen Barcelona experiences assessed by time, geography, booking needs and what a first visit can reasonably skip.',
  },
  {
    title: 'Best Things to Do in Seville',
    link: '/best-things-to-do-in-seville/',
    pubDate: '2026-07-30',
    description: 'Sixteen Seville experiences assessed by timing, pairings, booking needs and what a first visit can reasonably skip.',
  },
  {
    title: 'One Day in Barcelona',
    link: '/one-day-in-barcelona/',
    pubDate: '2026-08-03',
    description: 'A realistic one-day Barcelona route from Park Güell and the Sagrada Família through the old city to the waterfront, with the necessary cuts explained.',
  },
  {
    title: 'One Day in Seville',
    link: '/one-day-in-seville/',
    pubDate: '2026-07-30',
    description: 'A realistic one-day Seville route through Plaza de España, the Alcázar, Cathedral, Archivo and Santa Cruz, with clear limits on what fits.',
  },
  {
    title: 'Seville Tapas and Food Guide',
    link: '/seville-tapas-food-guide/',
    pubDate: '2026-07-30',
    description: 'How eating in Seville works: the tapas system, meal times, markets and what one documented stay actually ate.',
  },
  {
    title: '2 Days in Machu Picchu & Aguas Calientes',
    link: '/2-days-in-machu-picchu-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand two-night Machu Picchu and Aguas Calientes itinerary covering the archaeological park, town, Butterfly Zoo and rail journey.',
  },
  {
    title: '24 Days in South America: Complete Itinerary',
    link: '/24-days-in-south-america-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand 24-day South America itinerary through Peru, Bolivia, Chile, Argentina, Brazil and Uruguay, including Machu Picchu, Iguazú Falls and Buenos Aires.',
  },
  {
    title: '3 Days in Granada: Complete Itinerary',
    link: '/3-days-in-granada-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand Granada itinerary centred on the Alhambra, Generalife, Albaicín, historic streets and the city’s layered architecture.',
  },
  {
    title: '3 Days in La Paz: Complete Itinerary',
    link: '/3-days-in-la-paz-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand three-day La Paz itinerary through Plaza Murillo, markets, museums, Mi Teleférico, Hernando Siles Stadium and Valle de la Luna.',
  },
  {
    title: '3 Days in Lima: Complete Itinerary',
    link: '/3-days-in-lima-itinerary/',
    pubDate: '2026-11-20',
    description: 'A three-day Lima itinerary through the historic centre, Barranco, Miraflores, archaeological sites and museums, based on a first-hand September 2026 visit.',
  },
  {
    title: '3 Days in Mendoza: Complete Itinerary',
    link: '/3-days-in-mendoza-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand three-day Mendoza itinerary covering the city, Parque General San Martín, the foothill edge and a separate day in wine country.',
  },
  {
    title: '4 Days in Santiago: Complete Itinerary',
    link: '/4-days-in-santiago-itinerary/',
    pubDate: '2026-11-20',
    description: 'A first-hand four-day Santiago itinerary through the civic centre, museums, markets, parks, viewpoints and neighbourhoods of Chile’s capital.',
  },
  {
    title: '5 Days in Buenos Aires: Complete Itinerary',
    link: '/5-days-in-buenos-aires-itinerary/',
    pubDate: '2026-11-20',
    description: 'A five-night Buenos Aires itinerary through the historic centre, Recoleta, Palermo, San Telmo, Puerto Madero, La Boca and an optional Colonia day trip.',
  },
  {
    title: 'Aguas Calientes: Beyond Machu Picchu',
    link: '/aguas-calientes-beyond-machu-picchu/',
    pubDate: '2026-11-20',
    description: 'A practical account of Aguas Calientes beyond Machu Picchu, covering the railway town, market, Butterfly Zoo, hot springs and why two nights can work.',
  },
  {
    title: 'Barranco to Miraflores: Lima Coastal Route',
    link: '/barranco-to-miraflores-lima/',
    pubDate: '2026-11-20',
    description: 'A first-hand mixed route through Barranco and Miraflores in Lima, from street art and architecture to the cliffs and Pacific coast.',
  },
  {
    title: 'Best Things to Do in Buenos Aires',
    link: '/best-things-to-do-in-buenos-aires/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to the best things to do in Buenos Aires, from Plaza de Mayo and Teatro Colón to Recoleta, San Telmo, La Boca, Puerto Madero and Palermo.',
  },
  {
    title: 'Best Things to Do in La Paz',
    link: '/best-things-to-do-in-la-paz/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to the best things to do in La Paz, from Mi Teleférico and the city markets to Plaza Murillo, museums, viewpoints and Valle de la Luna.',
  },
  {
    title: 'Best Things to Do in Lima: A First-Hand Guide',
    link: '/best-things-to-do-in-lima/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to Lima’s Historic Centre, Barranco, the Pacific coast, huacas, Museo Larco and the museums that explain the city’s many layers.',
  },
  {
    title: 'Best Things to Do in Mendoza: A First-Hand Guide',
    link: '/best-things-to-do-in-mendoza/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to the best things to do in Mendoza, from its formal streets and parks to Cerro de la Gloria and a separate day in wine country.',
  },
  {
    title: 'Best Things to Do in Santiago',
    link: '/best-things-to-do-in-santiago/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to the best things to do in Santiago, Chile, from the historic centre and Vega Central to museums, parks and the city’s viewpoints.',
  },
  {
    title: 'Buenos Aires Neighbourhoods: A Barrio Guide',
    link: '/buenos-aires-neighbourhoods/',
    // This page carries no JSON-LD (see src/lib/provenance.ts); the date below exists only in this feed.
    pubDate: '2026-11-20',
    description: 'A barrio-by-barrio guide to Buenos Aires, from the civic centre and Recoleta to San Telmo, Puerto Madero, La Boca and Palermo.',
  },
  {
    title: 'Cusco to La Paz by Overnight Bus: What to Expect',
    link: '/cusco-to-la-paz-overnight-bus/',
    pubDate: '2026-11-20',
    description: 'A first-hand account of the comfortable Transzela overnight bus from Cusco to La Paz, including the 15-hour crossing, border process and arrival in Bolivia.',
  },
  {
    title: 'Huaca Pucllana, Lima: Is It Worth Visiting? | There & Back Again',
    link: '/huaca-pucllana-lima/',
    pubDate: '2026-11-20',
    description: 'A first-hand visit to Huaca Pucllana in Miraflores, where Lima’s pre-Hispanic adobe architecture remains inside the modern city.',
  },
  {
    title: 'Huayna Picchu Hike: What to Expect',
    link: '/huayna-picchu-hike/',
    pubDate: '2026-11-20',
    description: 'A practical account of the Huayna Picchu climb, covering the steep stone trail, mountain views, access planning and Machu Picchu below.',
  },
  {
    title: 'Iguazú Falls: Argentina or Brazil?',
    link: '/iguazu-falls-argentina-vs-brazil/',
    pubDate: '2026-11-20',
    description: 'A clear comparison of the Argentina and Brazil sides of Iguazú Falls: circuits and immersion in Argentina, panorama and wildlife additions in Brazil.',
  },
  {
    title: 'Iguazú Falls in 2 Days: Argentina and Brazil',
    link: '/iguazu-falls-in-2-days/',
    pubDate: '2026-11-20',
    description: 'A first-hand two-day Iguazú Falls itinerary across Argentina and Brazil, covering the circuits, Brazilian panorama, Macuco Safari and Parque das Aves.',
  },
  {
    title: 'La Paz Markets: Witches’ Market',
    link: '/la-paz-markets/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to La Paz’s Witches’ Market and Mercado Rodríguez, explaining how their ritual and everyday commerce reveal different sides of the city.',
  },
  {
    title: 'Lima Historic Centre & San Francisco Catacombs | There & Back Again',
    link: '/lima-historic-centre-san-francisco-catacombs/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to Lima’s Historic Centre, from San Francisco and its catacombs to Plaza Mayor, the Cathedral, Santo Domingo and Las Nazarenas.',
  },
  {
    title: 'Mendoza Beyond Wine: Parks and the City',
    link: '/mendoza-beyond-wine/',
    pubDate: '2026-11-20',
    description: 'A first-hand look at Mendoza beyond its wineries, from Parque General San Martín and Cerro de la Gloria to the parks, monuments and streets of the city.',
  },
  {
    title: 'Mi Teleférico in La Paz',
    link: '/mi-teleferico-la-paz/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to riding Mi Teleférico in La Paz as public transport, viewpoint and the clearest way to understand the city’s vertical geography.',
  },
  {
    title: 'Parque das Aves, Foz do Iguaçu',
    link: '/parque-das-aves-foz-do-iguacu/',
    pubDate: '2026-11-20',
    description: 'A first-hand visit to Parque das Aves in Foz do Iguaçu, a conservation-focused Atlantic Forest bird park beside the Brazilian side of Iguazú Falls.',
  },
  {
    title: 'Plaza de Mayo, Buenos Aires: A First Visit',
    link: '/plaza-de-mayo-buenos-aires/',
    // This page carries no JSON-LD (see src/lib/provenance.ts); the date below exists only in this feed.
    pubDate: '2026-11-20',
    description: 'Why Plaza de Mayo matters, what to see around Buenos Aires’s civic heart, and how to combine the square with the Cathedral, Cabildo and Congress.',
  },
  {
    title: 'Santiago Viewpoints: Which View to Choose',
    link: '/santiago-viewpoints/',
    pubDate: '2026-11-20',
    description: 'A first-hand comparison of Santiago viewpoints: San Cristóbal, Santa Lucía and Sky Costanera, and what each reveals about the city.',
  },
  {
    title: 'Valle de la Luna, La Paz: Is It Worth Visiting? | There & Back Again',
    link: '/valle-de-la-luna-la-paz/',
    pubDate: '2026-11-20',
    description: 'A first-hand guide to Valle de la Luna near La Paz: the eroded formations, walking experience, practical timing and whether the excursion is worth visiting.',
  },
];

/**
 * Every other published article. None of these carries a trustworthy
 * publication date in its source (see src/lib/provenance.ts, which
 * omits the published field rather than guess one for Cargo-migrated
 * and other undated chronicles). No pubDate is set for these items --
 * RSS 2.0 treats item-level pubDate as optional.
 */
const UNDATED_ARTICLES = [
  {
    title: '1 Day in Cádiz: Beaches and Old City',
    link: '/1-day-in-cadiz/',
    description: 'A one-day Cádiz itinerary from Seville with the Roman theatre, cathedral, La Caleta, Torre Tavira, food stops and practical transport advice.',
  },
  {
    title: 'Colònia Güell Day Trip: Gaudí’s Unfinished Colony',
    link: '/1-day-in-colonia-guell/',
    description: 'A half-day Colònia Güell trip from Barcelona to Gaudí’s unfinished crypt, the hanging-model experiment behind the Sagrada Família and the workers’ colony.',
  },
  {
    title: 'Córdoba Day Trip from Seville: One-Day Itinerary',
    link: '/1-day-in-cordoba/',
    description: 'A Córdoba day trip from Seville with a one-day route through the Mezquita-Cathedral, Judería, Roman Bridge, food stops and practical train advice.',
  },
  {
    title: 'Figueres and Girona Day Trip from Barcelona',
    link: '/1-day-in-figueres-girona/',
    description: 'A Figueres and Girona day trip from Barcelona pairing the Dalí Theatre-Museum with Girona\'s medieval old town, train planning and a realistic route.',
  },
  {
    title: 'Santiago de Compostela Day Trip from Porto',
    link: '/1-day-in-santiago-de-compostela/',
    description: 'A Santiago de Compostela day trip from Porto covering the cathedral, Praza do Obradoiro, Galician lunch, border crossing and transport planning.',
  },
  {
    title: 'Sintra Day Trip from Lisbon: One-Day Itinerary',
    link: '/1-day-in-sintra-the-mountain-of-romantic-follies/',
    description: 'A one-day Sintra trip from Lisbon covering Pena Palace, the Moorish Castle and Quinta da Regaleira, with route order, tickets and transport advice.',
  },
  {
    title: 'Tarragona and Sitges Day Trip from Barcelona',
    link: '/1-day-in-tarragona-sitges/',
    description: 'A Tarragona and Sitges day trip from Barcelona combining Roman ruins and the Catalan coast, with train planning, timing and the case for combining both stops.',
  },
  {
    title: '10 Days in Seville and Andalusia',
    link: '/10-days-in-sevilla/',
    description: 'A 10-day Seville and Andalusia itinerary using Seville as a base, with Córdoba and Granada day trips, food, flamenco, palaces and practical planning.',
  },
  {
    title: '2 Days in Cáceres: Medieval Old Town Itinerary',
    link: '/2-days-in-caceres/',
    description: 'A two-day Cáceres itinerary through its UNESCO medieval old town, plazas and towers, with arrival advice, practical timing and the case for staying overnight.',
  },
  {
    title: '2 Days in Évora: Chapel of Bones and Roman Temple',
    link: '/2-days-in-evora/',
    description: 'A two-day Évora itinerary covering the Roman Temple, Chapel of Bones and Alentejo old town, with arrival advice, practical timing and where it fits in Portugal.',
  },
  {
    title: '2 Days in Fez: Medina Itinerary',
    link: '/2-days-in-fez-itinerary/',
    description: 'A two-day Fez itinerary through Fez el-Bali, the tanneries and madrasas, with where to stay, food, guide advice and practical medina planning.',
  },
  {
    title: '3 Days in Madrid: Complete Itinerary',
    link: '/3-days-in-madrid-the-capital-at-full-volume/',
    description: 'A three-day Madrid itinerary covering the historic centre, museums, markets and food, with day-by-day routes, transport advice and practical costs.',
  },
  {
    title: '3 Days in Tangier: Itinerary and Practical Guide',
    link: '/3-days-in-tangier-at-the-edge-of-two-worlds/',
    description: 'A three-day Tangier itinerary covering the medina, Kasbah, Café Hafa, Chefchaouen and the ferry to Spain, with practical transport and costs.',
  },
  {
    title: '4 Days in Bologna: Food, Porticoes and Itinerary',
    link: '/4-days-in-bologna/',
    description: 'A four-day Bologna itinerary built around food, porticoes and the historic centre, with day-by-day planning, eating advice and a San Marino day trip.',
  },
  {
    title: '4 Days in Lagos: Algarve Beaches and Cliffs',
    link: '/4-days-in-lagos-the-coast-of-golden-cliffs/',
    description: 'A four-day Lagos itinerary for the Algarve, covering Ponta da Piedade, beaches, grottoes and Cabo de São Vicente, with transport and practical planning.',
  },
  {
    title: 'Mondim de Basto: 4-Day Itinerary',
    link: '/4-days-in-mondim-de-basto/',
    description: 'A four-day Mondim de Basto itinerary with mountain scenery, village life, transport advice and the case for stepping off Portugal’s main circuit.',
  },
  {
    title: '4 Days in Valencia: Complete Itinerary',
    link: '/4-days-in-valencia-itinerary/',
    description: 'A four-day Valencia itinerary covering the old city, Turia Gardens, City of Arts and Sciences, Albufera and paella, with practical route planning.',
  },
  {
    title: '4 Weeks Portugal to Spain by Rail & Road',
    link: '/4-weeks-portugal-to-spain-by-rail-road/',
    description: 'A four-week Portugal-to-Spain itinerary, Porto to Barcelona almost entirely overland — port lodges, fado, Algarve cliffs and Gaudí\'s basilica.',
  },
  {
    title: '5 Days in Lisbon: Complete Itinerary',
    link: '/5-days-in-lisbon-itinerary/',
    description: 'A five-day Lisbon itinerary covering Alfama, Belém, Sintra and the city\'s hills, with day-by-day routes, transport, food and practical planning.',
  },
  {
    title: '5 Days in Porto: Complete Itinerary',
    link: '/5-days-in-porto-the-city-the-river-built/',
    description: 'A five-day Porto itinerary covering Ribeira, Gaia, port lodges and the Douro Valley, with walking routes, day trips, costs and first-hand practical advice.',
  },
  {
    title: '7 Days in Barcelona: Complete Itinerary',
    link: '/7-days-in-barcelona/',
    description: 'A seven-day Barcelona itinerary covering Gaudí, the Gothic Quarter, Montjuïc, food and day trips, with a practical week-long route and first-hand planning.',
  },
  {
    title: 'Douro Valley Day Trip from Porto: One-Day Guide',
    link: '/douro-valley-day-trip/',
    description: 'A Douro Valley day trip from Porto with terraced vineyards, wine-country scenery and practical transport choices, plus realistic timing for a one-day visit.',
  },
  {
    title: 'Italy, Morocco and Seville: 4-Week Itinerary',
    link: '/italy-morocco-seville-4-week-itinerary/',
    description: 'A four-week itinerary through Italy, Morocco and Seville, linking Rome, Bologna, Marrakech, Tangier and Andalucía with practical route planning.',
  },
  {
    title: 'San Marino Day Trip from Bologna: Complete Guide',
    link: '/san-marino-day-trip-guide/',
    description: 'A San Marino day trip from Bologna via Rimini, with transport, timing and a walking route through the old republic\'s towers, lanes and mountain viewpoints.',
  },
  {
    title: '6 Days in Rome: Complete Itinerary and Food Guide',
    link: '/six-days-in-rome-at-the-table-of-empires/',
    description: 'A six-day Rome itinerary combining the Colosseum, Vatican, Trastevere and Roman food, with day-by-day routes, booking advice and practical costs.',
  },
  {
    title: 'Morocco in 14 Days: Marrakech to Tangier',
    link: '/the-imperial-circuit-morocco-in-14-days/',
    description: 'A 14-day Morocco itinerary through Marrakech, Rabat, Fes and Tangier, with route order, transport, costs and first-hand advice.',
  },
];

export async function GET(context) {
  // `context.site` comes from the `site` value configured in
  // astro.config.mjs -- no hostname is hardcoded here.
  const dated = [...DATED_ARTICLES].sort(
    (a, b) => new Date(b.pubDate) - new Date(a.pubDate),
  );

  return rss({
    title: 'There & Back Again',
    description: 'A literary travel chronicle by Mitch Chadban.',
    site: context.site,
    items: [
      ...dated.map((article) => ({
        title: article.title,
        link: article.link,
        pubDate: new Date(article.pubDate),
        description: article.description,
      })),
      ...UNDATED_ARTICLES.map((article) => ({
        title: article.title,
        link: article.link,
        description: article.description,
      })),
    ],
  });
}
