# 📝 Ejemplos de Datos para Copiar y Pegar

Esta guía contiene ejemplos listos para usar que puedes copiar y adaptar.

---

## 🌍 Ciudades para el Mapa 3D

### Ciudades Principales por Zona Horaria:

```typescript
// UTC+12 a +14 (Primeros en celebrar)
{ name: "Auckland", lat: -36.8485, lng: 174.7633, offset: 13 },
{ name: "Fiji", lat: -18.1416, lng: 178.4419, offset: 12 },
{ name: "Wellington", lat: -41.2865, lng: 174.7762, offset: 13 },

// UTC+10 a +11 (Oceanía)
{ name: "Sydney", lat: -33.8688, lng: 151.2093, offset: 11 },
{ name: "Melbourne", lat: -37.8136, lng: 144.9631, offset: 11 },
{ name: "Brisbane", lat: -27.4698, lng: 153.0251, offset: 10 },

// UTC+8 a +9 (Asia Oriental)
{ name: "Tokyo", lat: 35.6762, lng: 139.6503, offset: 9 },
{ name: "Seoul", lat: 37.5665, lng: 126.9780, offset: 9 },
{ name: "Hong Kong", lat: 22.3193, lng: 114.1694, offset: 8 },
{ name: "Singapore", lat: 1.3521, lng: 103.8198, offset: 8 },
{ name: "Shanghai", lat: 31.2304, lng: 121.4737, offset: 8 },
{ name: "Beijing", lat: 39.9042, lng: 116.4074, offset: 8 },
{ name: "Manila", lat: 14.5995, lng: 120.9842, offset: 8 },

// UTC+5 a +7 (Asia Central/Sudeste)
{ name: "Bangkok", lat: 13.7563, lng: 100.5018, offset: 7 },
{ name: "Jakarta", lat: -6.2088, lng: 106.8456, offset: 7 },
{ name: "Mumbai", lat: 19.0760, lng: 72.8777, offset: 5.5 },
{ name: "Delhi", lat: 28.7041, lng: 77.1025, offset: 5.5 },

// UTC+3 a +4 (Medio Oriente)
{ name: "Dubai", lat: 25.2048, lng: 55.2708, offset: 4 },
{ name: "Moscow", lat: 55.7558, lng: 37.6173, offset: 3 },
{ name: "Istanbul", lat: 41.0082, lng: 28.9784, offset: 3 },
{ name: "Riyadh", lat: 24.7136, lng: 46.6753, offset: 3 },

// UTC+1 a +2 (Europa/África)
{ name: "Paris", lat: 48.8566, lng: 2.3522, offset: 1 },
{ name: "London", lat: 51.5074, lng: -0.1278, offset: 0 },
{ name: "Berlin", lat: 52.5200, lng: 13.4050, offset: 1 },
{ name: "Rome", lat: 41.9028, lng: 12.4964, offset: 1 },
{ name: "Madrid", lat: 40.4168, lng: -3.7038, offset: 1 },
{ name: "Cairo", lat: 30.0444, lng: 31.2357, offset: 2 },
{ name: "Cape Town", lat: -33.9249, lng: 18.4241, offset: 2 },

// UTC-3 a -5 (América del Sur y Este de USA)
{ name: "São Paulo", lat: -23.5505, lng: -46.6333, offset: -3 },
{ name: "Rio de Janeiro", lat: -22.9068, lng: -43.1729, offset: -3 },
{ name: "Buenos Aires", lat: -34.6037, lng: -58.3816, offset: -3 },
{ name: "New York", lat: 40.7128, lng: -74.0060, offset: -5 },
{ name: "Toronto", lat: 43.6532, lng: -79.3832, offset: -5 },
{ name: "Miami", lat: 25.7617, lng: -80.1918, offset: -5 },

// UTC-6 a -8 (Oeste de USA)
{ name: "Mexico City", lat: 19.4326, lng: -99.1332, offset: -6 },
{ name: "Chicago", lat: 41.8781, lng: -87.6298, offset: -6 },
{ name: "Los Angeles", lat: 34.0522, lng: -118.2437, offset: -8 },
{ name: "San Francisco", lat: 37.7749, lng: -122.4194, offset: -8 },
{ name: "Las Vegas", lat: 36.1699, lng: -115.1398, offset: -8 },

// UTC-10 (Pacífico)
{ name: "Honolulu", lat: 21.3099, lng: -157.8581, offset: -10 },
```

---

## 🎆 Celebraciones Históricas

### Ejemplos completos:

```typescript
{
  id: "sydney-2000",
  year: 2000,
  city: "Sydney",
  country: "Australia",
  title: "Millennium Harbour of Light",
  description: "La celebración del milenio en el puerto de Sydney fue transmitida a más de 2 mil millones de espectadores",
  highlights: [
    "Fuegos artificiales lanzados desde el Sydney Harbour Bridge",
    "Más de 80,000 efectos pirotécnicos en 20 minutos",
    "Primera ciudad importante en celebrar el año 2000",
    "Costo estimado: $6 millones AUD"
  ],
  imageUrl: "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f",
  significance: "Marcó el inicio del nuevo milenio y estableció el estándar para celebraciones futuras",
  attendance: 1500000
},

{
  id: "rio-2016",
  year: 2016,
  city: "Rio de Janeiro",
  country: "Brazil",
  title: "Copacabana Beach Celebration",
  description: "Más de 2 millones de personas vestidas de blanco celebraron en la playa más icónica de Brasil",
  highlights: [
    "Fuegos artificiales de 16 minutos sobre el mar",
    "Tradición de saltar 7 olas para buena suerte",
    "12 escenarios con música en vivo",
    "Ritual de Iemanjá (ofrenda a la diosa del mar)"
  ],
  imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325",
  significance: "Una de las mayores celebraciones de playa del mundo con profundas raíces culturales",
  attendance: 2300000
},

{
  id: "london-2012",
  year: 2012,
  city: "London",
  country: "United Kingdom",
  title: "London Eye Fireworks Spectacular",
  description: "Londres celebró con fuegos artificiales desde el London Eye y Big Ben después de los Juegos Olímpicos",
  highlights: [
    "12,000 fuegos artificiales lanzados en 11 minutos",
    "Big Ben dio las campanadas a millones de personas",
    "Primera celebración post-Juegos Olímpicos de Londres 2012",
    "Tema: 'From the City to the World'"
  ],
  imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
  significance: "Celebró el exitoso año olímpico y la renovación de la ciudad",
  attendance: 250000
},

{
  id: "dubai-2020",
  year: 2020,
  city: "Dubai",
  country: "UAE",
  title: "Burj Khalifa Light Show",
  description: "El edificio más alto del mundo se convirtió en una pantalla LED gigante con espectáculo de luces",
  highlights: [
    "LED show en todo el Burj Khalifa (828 metros)",
    "Mensaje de esperanza tras COVID-19",
    "Fuegos artificiales sincronizados con música",
    "Transmitido en vivo a nivel global"
  ],
  imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
  significance: "Mensaje de resiliencia y esperanza durante la pandemia global",
  attendance: 500000
},

{
  id: "times-square-2015",
  year: 2015,
  city: "New York",
  country: "USA",
  title: "Times Square Ball Drop",
  description: "La icónica bola de cristal Waterford descendió ante un millón de personas en Times Square",
  highlights: [
    "Bola de 5,386 kg con 2,688 cristales Waterford",
    "32,256 LEDs creando 16 millones de colores",
    "Tradición desde 1907",
    "Una tonelada de confeti multicolor"
  ],
  imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819",
  significance: "La celebración de Año Nuevo más icónica de Estados Unidos, vista por mil millones en TV",
  attendance: 1000000
},

{
  id: "paris-2018",
  year: 2018,
  city: "Paris",
  country: "France",
  title: "Champs-Élysées Celebration",
  description: "París iluminó los Campos Elíseos con proyecciones en el Arco de Triunfo",
  highlights: [
    "Proyecciones 3D en el Arc de Triomphe",
    "Fuegos artificiales desde la Torre Eiffel",
    "2 millones de personas en las calles",
    "Espectáculo de luces sincronizado"
  ],
  imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
  significance: "Combinación perfecta de historia y tecnología moderna",
  attendance: 2000000
},

{
  id: "berlin-2009",
  year: 2009,
  city: "Berlin",
  country: "Germany",
  title: "Brandenburg Gate Party",
  description: "La Puerta de Brandemburgo fue el escenario de la fiesta al aire libre más grande de Alemania",
  highlights: [
    "Conciertos en vivo de artistas internacionales",
    "Celebración de 20 años de la caída del Muro",
    "2 km de fiesta en Straße des 17. Juni",
    "Fuegos artificiales sobre el símbolo de la reunificación"
  ],
  imageUrl: "https://images.unsplash.com/photo-1560969184-10fe8719e047",
  significance: "Celebró dos décadas de Alemania reunificada",
  attendance: 1000000
},

{
  id: "hong-kong-2017",
  year: 2017,
  city: "Hong Kong",
  country: "China",
  title: "Victoria Harbour Countdown",
  description: "Espectacular show de luces y fuegos artificiales sobre el puerto Victoria",
  highlights: [
    "Fuegos artificiales desde barcos y edificios",
    "Symphony of Lights en 44 edificios",
    "Cuenta regresiva digital en el ICC",
    "Tema: 'Best Wishes from Hong Kong'"
  ],
  imageUrl: "https://images.unsplash.com/photo-1536599424071-1a0b5fadc276",
  significance: "Uno de los horizontes urbanos más espectaculares del mundo iluminado",
  attendance: 350000
},

{
  id: "taipei-2021",
  year: 2021,
  city: "Taipei",
  country: "Taiwan",
  title: "Taipei 101 Fireworks",
  description: "El rascacielos Taipei 101 lanzó fuegos artificiales desde su estructura de 508 metros",
  highlights: [
    "300 segundos de fuegos artificiales",
    "16,000 efectos pirotécnicos",
    "Tema: 'Hope and Happiness'",
    "Transmitido a más de 50 países"
  ],
  imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b",
  significance: "Mensaje de esperanza tras superar exitosamente los desafíos de COVID-19",
  attendance: 200000
},

{
  id: "edinburgh-2019",
  year: 2019,
  city: "Edinburgh",
  country: "Scotland",
  title: "Hogmanay Festival",
  description: "La tradición escocesa de Hogmanay con ceilidh, fuegos artificiales y el famoso 'first-footing'",
  highlights: [
    "Torchlight procession con 25,000 personas",
    "Concierto en vivo frente al Castillo",
    "Fuegos artificiales de medianoche",
    "Tradición de Auld Lang Syne"
  ],
  imageUrl: "https://images.unsplash.com/photo-1557408635-7f2e1d99c1c6",
  significance: "Una de las celebraciones de Año Nuevo más antiguas y auténticas del mundo",
  attendance: 75000
},

{
  id: "las-vegas-2014",
  year: 2014,
  city: "Las Vegas",
  country: "USA",
  title: "Vegas Strip Fireworks",
  description: "Fuegos artificiales simultáneos desde 7 casinos a lo largo del Strip",
  highlights: [
    "80,000 fuegos artificiales en 8 minutos",
    "Lanzados desde 7 hoteles simultáneamente",
    "4 millas del Strip cerradas al tráfico",
    "Mayor show pirotécnico de Estados Unidos"
  ],
  imageUrl: "https://images.unsplash.com/photo-1580674285054-bed31e145f59",
  significance: "La celebración más extravagante y sincronizada de múltiples venues",
  attendance: 335000
},

{
  id: "amsterdam-2013",
  year: 2013,
  city: "Amsterdam",
  country: "Netherlands",
  title: "Dam Square Celebration",
  description: "Miles de personas se reunieron en Dam Square para una celebración llena de fuegos artificiales",
  highlights: [
    "DJ sets en vivo hasta el amanecer",
    "Fuegos artificiales a lo largo de los canales",
    "Tradición del champagne en Dam Square",
    "Celebración descentralizada en toda la ciudad"
  ],
  imageUrl: "https://images.unsplash.com/photo-1584003313540-5dc5de610e17",
  significance: "Celebración espontánea y comunitaria en una de las ciudades más liberales",
  attendance: 150000
}
```

---

## 🌍 Tradiciones del Mundo

### Ejemplos completos:

```typescript
// ASIA

{
  id: "japan-joya-no-kane",
  country: "Japón",
  countryCode: "JP",
  emoji: "🇯🇵",
  title: "Joya no Kane - Las 108 Campanadas",
  description: "Los templos budistas tocan las campanas 108 veces para purificar los 108 deseos mundanos",
  details: [
    "108 campanadas que representan las tentaciones humanas",
    "Comienza antes de medianoche y termina después",
    "Se come toshikoshi soba (fideos de año nuevo) para longevidad",
    "Visita al santuario (hatsumode) justo después de medianoche"
  ],
  symbolism: "Purificación espiritual y renovación para comenzar el año limpio de deseos materiales",
  continent: "Asia"
},

{
  id: "china-red-envelopes",
  country: "China",
  countryCode: "CN",
  emoji: "🇨🇳",
  title: "Sobres Rojos y Fuegos Artificiales",
  description: "Los fuegos artificiales alejan la mala suerte y los sobres rojos traen prosperidad",
  details: [
    "Fuegos artificiales para ahuyentar espíritus malignos",
    "Sobres rojos (hongbao) con dinero para niños y solteros",
    "Reunión familiar para cena de Nochevieja",
    "Limpieza profunda de la casa antes del año nuevo"
  ],
  symbolism: "El rojo simboliza buena fortuna y alegría, espantando la mala suerte del año pasado",
  continent: "Asia"
},

{
  id: "philippines-polka-dots",
  country: "Filipinas",
  countryCode: "PH",
  emoji: "🇵🇭",
  title: "Media Noche y Ropa de Lunares",
  description: "Vestir lunares, saltar a medianoche y 13 frutas redondas para prosperidad",
  details: [
    "Ropa con lunares para atraer dinero (círculos = monedas)",
    "Saltar a medianoche para crecer más alto",
    "12 frutas redondas para cada mes del año",
    "Mesa llena de comida para abundancia todo el año",
    "Hacer ruido con bocinas y ollas"
  ],
  symbolism: "Las formas redondas representan monedas y prosperidad económica",
  continent: "Asia"
},

{
  id: "thailand-wat-pho",
  country: "Tailandia",
  countryCode: "TH",
  emoji: "🇹🇭",
  title: "Merit Making en los Templos",
  description: "Visitas a templos budistas para hacer méritos y recibir bendiciones para el año nuevo",
  details: [
    "Ofrenda de comida a los monjes al amanecer",
    "Liberación de pájaros o peces para hacer mérito",
    "Meditación en grupo en los templos",
    "Cuenta regresiva en lugares emblemáticos como Wat Arun"
  ],
  symbolism: "Acumular méritos kármicos para un año próspero y feliz",
  continent: "Asia"
},

// EUROPA

{
  id: "spain-grapes",
  country: "España",
  countryCode: "ES",
  emoji: "🇪🇸",
  title: "Las 12 Uvas de la Suerte",
  description: "Comer una uva con cada campanada de medianoche trae suerte para cada mes del año",
  details: [
    "Exactamente 12 uvas, una por cada campanada del reloj",
    "Se comen en la Puerta del Sol en Madrid (transmitido en vivo)",
    "Ropa interior roja para amor, amarilla para dinero",
    "Cena de Nochevieja con familia (cenillos, mariscos)"
  ],
  symbolism: "Cada uva representa un deseo para cada mes del próximo año",
  continent: "Europe"
},

{
  id: "denmark-plates",
  country: "Dinamarca",
  countryCode: "DK",
  emoji: "🇩🇰",
  title: "Romper Platos en las Puertas",
  description: "Romper vajilla en las puertas de amigos es señal de cariño y buena suerte",
  details: [
    "Saltar desde sillas a medianoche para 'saltar' al año nuevo",
    "Romper platos viejos en las puertas de seres queridos",
    "Más platos rotos = más amigos y buena suerte",
    "Discurso de la Reina transmitido antes de medianoche"
  ],
  symbolism: "Los platos rotos representan dejar ir el pasado y abrazar lo nuevo",
  continent: "Europe"
},

{
  id: "scotland-hogmanay",
  country: "Escocia",
  countryCode: "GB-SCT",
  emoji: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  title: "Hogmanay y First-Footing",
  description: "El primer pie que cruza tu puerta determina tu suerte; preferiblemente un hombre moreno con regalos",
  details: [
    "First-footing: el primer visitante del año trae carbón, sal, pan",
    "Torchlight procession (desfile de antorchas)",
    "Cantar 'Auld Lang Syne' tomados de las manos",
    "Limpieza de la casa antes de medianoche"
  ],
  symbolism: "El 'first-footer' moreno trae buena suerte; los regalos simbolizan calor, sabor y comida",
  continent: "Europe"
},

{
  id: "italy-lentils",
  country: "Italia",
  countryCode: "IT",
  emoji: "🇮🇹",
  title: "Lentejas, Ropa Interior Roja y Cotechino",
  description: "Las lentejas traen dinero, la ropa interior roja amor, y el cotechino abundancia",
  details: [
    "Comer lentejas a medianoche para riqueza (forma de monedas)",
    "Ropa interior roja para amor y fertilidad",
    "Cotechino con lentejas (salchicha tradicional)",
    "Tirar objetos viejos por la ventana en algunas regiones"
  ],
  symbolism: "Las lentejas simbolizan monedas y prosperidad económica",
  continent: "Europe"
},

{
  id: "greece-onion",
  country: "Grecia",
  countryCode: "GR",
  emoji: "🇬🇷",
  title: "Colgar Cebolla en la Puerta",
  description: "Una cebolla colgada en la puerta simboliza renacimiento y crecimiento",
  details: [
    "Cebolla colgada en la puerta principal",
    "Los padres despiertan a los niños golpeándolos con la cebolla",
    "Vasilopita: pastel con moneda escondida dentro",
    "Quien encuentra la moneda tendrá suerte todo el año"
  ],
  symbolism: "La cebolla representa renacimiento (brota incluso sin agua) y el pastel la prosperidad",
  continent: "Europe"
},

// AMÉRICAS

{
  id: "colombia-suitcases",
  country: "Colombia",
  countryCode: "CO",
  emoji: "🇨🇴",
  title: "Correr con Maletas Vacías",
  description: "Correr alrededor de la cuadra con una maleta vacía asegura un año lleno de viajes",
  details: [
    "Salir corriendo con maleta vacía a medianoche",
    "Ropa interior amarilla para buena suerte y dinero",
    "Comer 12 uvas con cada campanada",
    "Quemar muñecos 'Año Viejo' (papier-mâché con ropa vieja)"
  ],
  symbolism: "La maleta representa el deseo de viajar y tener aventuras en el nuevo año",
  continent: "Americas"
},

{
  id: "ecuador-año-viejo",
  country: "Ecuador",
  countryCode: "EC",
  emoji: "🇪🇨",
  title: "Quemar el Año Viejo",
  description: "Muñecos de tamaño real representando el año viejo son quemados a medianoche",
  details: [
    "Crear muñecos de papier-mâché de políticos, celebridades o 'año viejo'",
    "Llenar con pólvora y papeles viejos",
    "Quemar exactamente a medianoche",
    "Algunas personas saltan sobre las llamas 12 veces"
  ],
  symbolism: "Quemar lo malo del año pasado para comenzar fresco y renovado",
  continent: "Americas"
},

{
  id: "brazil-beach-offerings",
  country: "Brasil",
  countryCode: "BR",
  emoji: "🇧🇷",
  title: "Ofrendas a Iemanjá en la Playa",
  description: "Millones visten de blanco y lanzan flores al mar para la diosa Iemanjá",
  details: [
    "Vestir completamente de blanco en la playa",
    "Lanzar flores blancas al mar como ofrenda a Iemanjá",
    "Saltar 7 olas para buena suerte",
    "Si las olas devuelven tu ofrenda, fue rechazada"
  ],
  symbolism: "Iemanjá es la diosa del mar; las ofrendas traen protección y bendiciones",
  continent: "Americas"
},

{
  id: "chile-cemetery",
  country: "Chile",
  countryCode: "CL",
  emoji: "🇨🇱",
  title: "Año Nuevo en el Cementerio",
  description: "En Valparaíso, miles celebran con sus seres queridos fallecidos en el cementerio",
  details: [
    "Reunión familiar en el cementerio",
    "Música en vivo, comida y bebidas junto a las tumbas",
    "Fuegos artificiales sobre el puerto de Valparaíso",
    "Tradición única de conectar con los ancestros"
  ],
  symbolism: "Celebrar con los que ya no están, manteniendo vivas las memorias familiares",
  continent: "Americas"
},

// OCEANÍA

{
  id: "australia-fireworks",
  country: "Australia",
  countryCode: "AU",
  emoji: "🇦🇺",
  title: "Sydney Harbour Bridge Fireworks",
  description: "Una de las primeras celebraciones globales con espectáculo pirotécnico sobre el puerto",
  details: [
    "Dos shows de fuegos artificiales (9pm familiar y medianoche)",
    "Más de 100,000 efectos desde el Harbour Bridge",
    "Picnic en parques con vista al puerto desde el mediodía",
    "Transmitido en vivo a mil millones de espectadores"
  ],
  symbolism: "Australia es uno de los primeros países en recibir el año nuevo, marcando el inicio global",
  continent: "Oceania"
},

// ÁFRICA

{
  id: "south-africa-countdown",
  country: "Sudáfrica",
  countryCode: "ZA",
  emoji: "🇿🇦",
  title: "Cape Town V&A Waterfront",
  description: "Celebración multicultural con conciertos y fuegos artificiales en el puerto",
  details: [
    "Conciertos gratuitos en V&A Waterfront",
    "Fuegos artificiales sobre Table Mountain",
    "Tradiciones de múltiples culturas (Xhosa, Zulu, Afrikáans)",
    "Celebración de la diversidad sudafricana"
  ],
  symbolism: "Unión de diversas culturas celebrando juntas el nuevo año",
  continent: "Africa"
}
```

---

## 📺 Canales de YouTube Recomendados

### Por Ciudad:

```
Sydney, Australia:
- ABC News (Australia): @ABCNewsAustralia
- 7NEWS Australia: @7NEWS
- Sydney Opera House: @SydneyOperaHouse

Tokyo, Japan:
- NHK WORLD-JAPAN: @NHKWORLD
- Tokyo Live Camera: @TokyoLiveCamera
- TV Asahi: @tvassahi

Dubai, UAE:
- Dubai Media Office: @DubaiMediaOffice
- Visit Dubai: @VisitDubai
- Emaar: @EmaarDubai

Moscow, Russia:
- RT: @RT
- TASS: @TASSagency

Paris, France:
- France 24: @France24
- BFMTV: @BFMTV

London, UK:
- BBC News: @BBCNews
- Sky News: @SkyNews
- ITV News: @ITVNews

New York, USA:
- Times Square NYC: @TimesSquareNYC
- NBC New York: @NBCNewYork
- PIX11 News: @PIX11News

Los Angeles, USA:
- KTLA 5: @KTLA5
- FOX 11 Los Angeles: @FOXLA
- ABC7: @ABC7

Las Vegas, USA:
- Las Vegas Fremont Street: @VEGASSTREETSEVENTS
- FOX5 Vegas: @FOX5Vegas

Rio de Janeiro, Brazil:
- TV Globo: @tvglobo
- Copacabana Beach Cam: buscar en vivo

Singapore:
- CNA: @channelnewsasia
- Marina Bay Sands: @MarinaBaySands
```

---

## 🎵 Canciones Recomendadas

### Música Libre de Derechos:

```typescript
// Clásicos de Año Nuevo (dominio público)
{
  id: 1,
  title: "Auld Lang Syne",
  artist: "Traditional Scottish",
  duration: "4:12",
  url: "/audio/auld-lang-syne.mp3"
},

// Música de Incompetech (Creative Commons)
{
  id: 2,
  title: "Jingle Punks - The Memo",
  artist: "Kevin MacLeod",
  duration: "2:43",
  url: "/audio/the-memo.mp3"
},

{
  id: 3,
  title: "Celebration",
  artist: "Kevin MacLeod",
  duration: "3:28",
  url: "/audio/celebration.mp3"
},

// YouTube Audio Library (libre de derechos)
{
  id: 4,
  title: "Fireworks",
  artist: "Silent Partner",
  duration: "2:51",
  url: "/audio/fireworks.mp3"
},

{
  id: 5,
  title: "New Year",
  artist: "Riot",
  duration: "3:15",
  url: "/audio/new-year.mp3"
}
```

### Fuentes de música libre:
- [Incompetech](https://incompetech.com) - Kevin MacLeod
- [YouTube Audio Library](https://youtube.com/audiolibrary)
- [Free Music Archive](https://freemusicarchive.org)
- [Bensound](https://bensound.com)

---

## 📊 Estadísticas Útiles

```typescript
// Estadísticas globales reales para usar:

{
  value: "38",
  label: "Time Zones",
  description: "Around the world",
  icon: Globe
},

{
  value: "4.9B",
  label: "People",
  description: "Celebrating globally",
  icon: Users
},

{
  value: "24h",
  label: "Celebration Wave",
  description: "Across the planet",
  icon: Clock
},

{
  value: "193",
  label: "Countries",
  description: "Joining the party",
  icon: MapPin
},

{
  value: "$1B+",
  label: "Fireworks",
  description: "Spent worldwide",
  icon: Sparkles
},

{
  value: "2B+",
  label: "TV Viewers",
  description: "Watching live",
  icon: Tv
}
```

---

## 🗺️ Coordenadas de Ciudades Importantes

### Formato rápido (nombre, lat, lng, UTC offset):

```
Auckland: -36.8485, 174.7633, +13
Sydney: -33.8688, 151.2093, +11
Tokyo: 35.6762, 139.6503, +9
Hong Kong: 22.3193, 114.1694, +8
Dubai: 25.2048, 55.2708, +4
Moscow: 55.7558, 37.6173, +3
Paris: 48.8566, 2.3522, +1
London: 51.5074, -0.1278, 0
New York: 40.7128, -74.0060, -5
Los Angeles: 34.0522, -118.2437, -8
Honolulu: 21.3099, -157.8581, -10
```

---

**Última actualización:** 2025-11-18
