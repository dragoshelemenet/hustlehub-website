export const studio = {
  brandName: 'Studio HustleHub București',
  shortName: 'HUSTLEHUB',
  mapsName: 'Studio Inregistrari HustleHub Music Romania',
  domain: 'https://hustlehub.ro',
  tagline: 'Sunetul care definește hitul tău.',
  description:
    'Studio de înregistrări și producție muzicală profesională în București (lângă metrou Constantin Brâncoveanu). Înregistrări vocale, beat-uri custom, mix & master, voice-over, foto/video artiști și workshop-uri 1:1. Rating 5.0★ din 58 recenzii Google.',
  phoneDisplay: '+40 790 758 134',
  phoneShort: '0790 758 134',
  phoneHref: 'tel:+40790758134',
  bookingConcertsPhone: '+40 727 352 994',
  whatsappHref:
    'https://wa.me/40790758134?text=Salut%20HustleHub!%20Vreau%20s%C4%83%20rezerv%20o%20sesiune%20la%20studio.',
  address: {
    street: 'Intrarea Crișul Alb 17',
    sector: 'Sector 4',
    city: 'București',
    postalCode: '040726',
    country: 'RO',
    metro: 'Metrou Constantin Brâncoveanu',
    full: 'Intrarea Crișul Alb 17, Sector 4, 040726 București (lângă metrou Constantin Brâncoveanu)',
  },
  coords: {
    lat: 44.3935919,
    lng: 26.098078,
    dms: '44°23\'37"N · 26°05\'53"E',
  },
  rating: {
    value: '5.0',
    count: 58,
  },
  amenities: [
    'Parcare gratuită',
    'Wi-Fi gratuit',
    'Plată cu cardul',
    'Deschis 24/7',
  ],
  mapsUrl: 'https://maps.app.goo.gl/sF3QXjNpRQnsJALJA',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Intrarea+Crisul+Alb+17,+040726+Bucuresti&t=&z=16&ie=UTF8&iwloc=&output=embed',
  streetViewEmbedUrl:
    'https://maps.google.com/maps?q=44.3935919,26.098078&layer=c&cbll=44.3935919,26.098078&cbp=12,90,0,0,0&output=svembed',
  socials: {
    instagramHandle: '@hustlehubmusic.ro',
    instagramUrl: 'https://www.instagram.com/hustlehubmusic.ro/',
    tiktokHandle: '@hustlehubmusic.ro',
    tiktokUrl: 'https://www.tiktok.com/@hustlehubmusic.ro',
    youtubeHandle: '@HustleHubMusic',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    facebookName: 'Studio HustleHub Bucuresti',
    facebookUrl: 'https://www.facebook.com/people/Studio-HustleHub-Bucuresti/61587195704409/',
  },
  legal: {
    company: 'ART & SOUND CREATION SRL',
    cui: '46440042',
    regCom: 'J40/13058/2022',
    euid: 'ROONRC.J40/13058/2022',
    founded: '07.07.2022',
    city: 'București, Sectorul 4',
  },
  hoursLabel: 'STUDIO DESCHIS (24/7)',
  experience: '10+ ani experiență',
};

export interface ServiceItem {
  number: string;
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  details: string;
  icon: 'mic' | 'music' | 'sliders' | 'podcast' | 'video' | 'users';
  tone: 'featured' | 'rose' | 'violet' | 'amber';
  seoTitle: string;
  seoDescription: string;
  image: string;
  summary: string;
  steps: string[];
  included: string[];
  gearSlugs: string[];
  faqs: { q: string; a: string }[];
  whatsappText: string;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    id: 'inregistrari-vocale',
    slug: 'inregistrari-vocale-bucuresti',
    title: 'Înregistrări Vocale',
    shortDesc: 'Cabine tratate acustic, microfoane studio high-end.',
    details:
      'Sesiuni profesionale cu inginer de sunet dedicat pe Ableton 12, microfon Lewitt LCT 540 S și preamplificare Universal Audio Apollo Twin X Heritage.',
    icon: 'mic',
    tone: 'featured',
    seoTitle: 'Înregistrări Vocale București Sector 4 (24/7) | Studio HustleHub',
    seoDescription:
      'Studio profesional de înregistrări vocale în București Sector 4 (lângă metrou Brâncoveanu): cabină vocală tratată acustic, Lewitt LCT 540 S, Apollo Twin X Heritage și inginer de sunet inclus 24/7.',
    image: '/images/gmaps_08_vocal_booth.webp',
    summary:
      'Trage vocea curat, cu impact și energie, într-o cabină vocală tratată acustic în București Sector 4 (Intrarea Crișul Alb 17, lângă metrou Constantin Brâncoveanu). Fiecare sesiune include inginer de sunet dedicat pe Ableton Live 12, monitorizare în timp real cu Auto-Tune și compresie UAD fără latență.',
    steps: [
      'Ne scrii pe WhatsApp ce stil tragi (Trap, Drill, Hip-Hop, Pop, Reggaeton) și alegem ora potrivită — program 24/7.',
      'Încărcăm negativul tău în Ableton Live 12, setăm tonalitatea și lanțul de monitorizare UAD în timp real pe Apollo Twin X.',
      'Tragem dublele principale, back-urile și ad-lib-urile în cabina vocală pe Lewitt LCT 540 S, cu îndrumare de la inginer.',
      'Primești demo-ul editat pe loc sau continuăm direct cu Mix & Master profesional gata de Spotify și YouTube.',
    ],
    included: [
      'Inginer de sunet dedicat (10+ ani experiență)',
      'Cabină vocală izolată acustic + microfon Lewitt LCT 540 S',
      'Preamplificare Universal Audio Apollo Twin X Heritage + efecte în timp real',
      'Parcare gratuită, Wi-Fi și acces la Artist Lounge',
    ],
    gearSlugs: ['lewitt-lct-540-s', 'apollo-twin-x-heritage', 'acustica-control-room-vocal-booth'],
    faqs: [
      {
        q: 'Cât durează o sesiune de înregistrare vocală pentru o piesă?',
        a: 'De obicei între 1 și 2 ore, în funcție de structura piesei, numărul de duble și ad-lib-uri. Putem programa sesiuni și noaptea (program 24/7 cu programare).',
      },
      {
        q: 'Pot veni fără experiență în studio?',
        a: 'Absolut! Inginerul nostru te ghidează pe distanța la microfon, respirație, timing și energie astfel încât să scoți cea mai bună dublă.',
      },
      {
        q: 'Dacă înregistrez la HustleHub, primesc bonus la copertă sau video?',
        a: 'Da! Prin parteneriatul oficial HustleHub × WSOD.PROD, artiștii care înregistrează la noi pot fi eligibili pentru o copertă grafică gratuită și primesc automat −25% reducere la primul video animat sau filmat.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau să rezerv o sesiune de înregistrări vocale.',
  },
  {
    number: '02',
    id: 'productie-beaturi',
    slug: 'productie-beat-uri-custom',
    title: 'Producție & Beat-uri',
    shortDesc: 'Instrumentale custom, aranjament muzical complet.',
    details:
      'Beat-uri originale adaptate vocii și stilului tău (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk) și muzică originală pentru aplicații sau social media.',
    icon: 'music',
    tone: 'rose',
    seoTitle: 'Producție Muzicală & Beat-uri Custom București | Studio HustleHub',
    seoDescription:
      'Beat-uri originale custom (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk) și producție muzicală completă în București Sector 4 sau remote la Studio HustleHub.',
    image: '/images/gmaps_07_control_neon.webp',
    summary:
      'Vrei un instrumental unic, construit exact pe timbrul vocii și flow-ul tău, fără riscuri de copyright pe YouTube sau Spotify? La Studio HustleHub producem beat-uri originale custom și aranjamente complete direct în studio (alături de tine) sau remote.',
    steps: [
      'Ne trimiți 1–2 piese de referință sau ne spui vibe-ul și genul (Trap, Drill, Hip-Hop, Pop, Afrotrap, Reggaeton, Phunk).',
      'Construim ideea principală (melodie, tobe, 808, structură) în Ableton Live 12 pe monitoare EVE Audio SC207.',
      'Ajustăm BPM-ul, tonalitatea și break-urile exact pe versurile și vocea ta.',
      'Primești instrumentalul final WAV + stems (trackout) gata de înregistrare, distribuție și monetizare 100%.',
    ],
    included: [
      'Instrumental 100% original, adaptat vocii și structurii piesei tale',
      'Aranjament complet (intro, strofe, refren, bridge, outro)',
      'Fișiere WAV 24-bit + opțiune trackout (stems separate)',
      'Posibilitate de sesiune de compoziție live în studio sau livrare remote',
    ],
    gearSlugs: ['ableton-live-12-inginer', 'eve-audio-sc207', 'casti-audio-technica-midi'],
    faqs: [
      {
        q: 'Beat-ul custom este exclusiv pentru piesa mea?',
        a: 'Da, lucrăm instrumentale custom construite special pentru tine, astfel încât să poți lansa și monetiza piesa pe Spotify, Apple Music și YouTube fără probleme de drepturi.',
      },
      {
        q: 'Ce genuri muzicale produceți la Studio HustleHub?',
        a: 'Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk, dar și muzică originală pentru reclame, aplicații, jocuri sau content social media.',
      },
      {
        q: 'Putem construi beat-ul și trage vocea în aceeași zi?',
        a: 'Da! Putem face sesiune completă în studio: pornim de la ideea de beat și tragem direct vocea peste el cât e vibe-ul cald.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau un beat custom / producție muzicală.',
  },
  {
    number: '03',
    id: 'mix-master',
    slug: 'mix-master-bucuresti-remote',
    title: 'Mix & Master',
    shortDesc: 'Sound profesional, loudness competitiv pe platforme.',
    details:
      'Mixaj și masterizare la standarde Spotify, Apple Music și YouTube. Disponibil atât direct în studio, cât și în regim remote, oriunde te-ai afla.',
    icon: 'sliders',
    tone: 'amber',
    seoTitle: 'Mix & Master Profesional București & Remote | Studio HustleHub',
    seoDescription:
      'Servicii profesionale de Mix & Master în București (Sector 4) și Remote. Sound curat, voce clară și loudness competitiv pentru Spotify, Apple Music și YouTube. Ascultă Înainte / După.',
    image: '/images/gmaps_06_daw_amber.webp',
    summary:
      'Transformăm piesa ta într-un master gata de lansare pe Spotify, Apple Music, TikTok și YouTube. Lucrăm în Control Room tratat acustic pe monitoare EVE Audio SC207 cu lanț hibrid analog-digital UAD, atât pentru piesele trase la noi, cât și în regim 100% remote.',
    steps: [
      'Ne trimiți fișierele (stems / trackout sau voce + negativ) prin WeTransfer/Drive sau lucrăm direct pe sesiunea trasă în studio.',
      'Curățăm vocea (editare, timing, de-essing, corecție tonală naturală sau Auto-Tune) și echilibrăm frecvențele cu instrumentalul.',
      'Aplicăm mixajul creativ (compresie, spațiu, ad-lib effects, automatizări) și masterizarea la loudness competitiv.',
      'Primești varianta de preview, facem reviziile necesare și livrăm Master-ul final WAV 24-bit + MP3 320 kbps.',
    ],
    included: [
      'Editare vocală, curățare respirații, aliniere timing și tuning',
      'Mixaj complet pe EVE Audio SC207 în cameră tratată acustic',
      'Masterizare calibrată pentru Spotify, Apple Music, YouTube & club',
      'Disponibil 100% remote în toată România și diaspora',
    ],
    gearSlugs: ['eve-audio-sc207', 'ableton-live-12-inginer', 'apollo-twin-x-heritage'],
    faqs: [
      {
        q: 'Pot asculta exemple reale Înainte și După Mix & Master?',
        a: 'Da! Pe pagina noastră /audio poți comuta live între Înainte și După Master pe piese reale HustleHub Music (WHITE, PRESTO, BARCA, ARME LETALE).',
      },
      {
        q: 'Cum trimit piesa dacă sunt în alt oraș sau în străinătate (remote)?',
        a: 'Exporți pistele separate (stems WAV, uscate, fără efecte pe master) și ni le trimiți pe WhatsApp prin link Google Drive / WeTransfer.',
      },
      {
        q: 'Cât durează livrarea unui Mix & Master?',
        a: 'În mod normal între 24 și 72 de ore, în funcție de complexitatea proiectului și de eventualele revizii.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau o ofertă pentru Mix & Master.',
  },
  {
    number: '04',
    id: 'voice-over-podcast',
    slug: 'voice-over-podcast-bucuresti',
    title: 'Voice-Over & Podcast',
    shortDesc: 'Înregistrări audio clare pentru media și podcasturi.',
    details:
      'Voce curată, fără reflexii, pentru reclame TV/radio, spoturi online, YouTube, podcasturi, audiobook-uri și mesaje telefonice IVR.',
    icon: 'podcast',
    tone: 'violet',
    seoTitle: 'Studio Voice-Over, Reclame & Podcast București | Studio HustleHub',
    seoDescription:
      'Înregistrări audio cristaline pentru reclame TV/radio, spoturi online, podcasturi, YouTube, audiobook-uri și mesaje IVR în cabină tratată acustic (Sector 4, București).',
    image: '/images/gmaps_04_lounge.webp',
    summary:
      'Ai nevoie de o voce curată, caldă și fără ecou de cameră pentru reclame, podcast, canal de YouTube, curs online, audiobook sau centrală telefonică (IVR)? Cabina noastră tratată acustic și microfonul sub-zero self-noise Lewitt LCT 540 S oferă un sunet broadcast impecabil.',
    steps: [
      'Ne trimiți scenariul / textul și stabilim rapid o sesiune în studio (24/7 cu programare).',
      'Înregistrăm mai multe duble cu intonații diferite în cabina vocală izolată, fără zgomot de fond.',
      'Curățăm pauzele, zgomotele de respirație și aplicăm EQ + compresie broadcast.',
      'Primești fișierele gata de difuzare (WAV / MP3, aliniate la standarde LUFS pentru TV, radio, YouTube sau Spotify).',
    ],
    included: [
      'Cabină vocală tratată acustic fără reflexii sau zgomot exterior',
      'Microfon condenser Lewitt LCT 540 S (4 dB-A self-noise)',
      'Inginer de sunet dedicat + editare, curățare și masterizare voce',
      'Livrare rapidă în formate broadcast WAV / MP3',
    ],
    gearSlugs: ['lewitt-lct-540-s', 'acustica-control-room-vocal-booth', 'apollo-twin-x-heritage'],
    faqs: [
      {
        q: 'Înregistrați și mesaje telefonice IVR sau reclame scurte de 15–30 secunde?',
        a: 'Da, tragem rapid spoturi radio/TV, reclame TikTok/Meta Ads, intro-uri de YouTube și mesaje IVR, livrate curate și gata de upload.',
      },
      {
        q: 'Livrați fișierele deja curățate și aduse la volum optim (LUFS)?',
        a: 'Da, putem livra atât vocea brută, cât și varianta finală curățată, editată și masterizată la −14 LUFS (online/YouTube/Spotify) sau −23 LUFS (TV/radio).',
      },
      {
        q: 'Există parcare și acces ușor la studio?',
        a: 'Da, suntem pe Intrarea Crișul Alb 17, Sector 4, București, aproape de metrou Constantin Brâncoveanu, cu parcare gratuită.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau o sesiune de Voice-Over / Podcast.',
  },
  {
    number: '05',
    id: 'video-foto-artisti',
    slug: 'video-foto-artisti-bucuresti',
    title: 'Video & Foto Artiști',
    shortDesc: 'Sesiuni foto, clipuri de studio, content promo.',
    details:
      'Colaborare directă cu videografi și fotografi de top pentru videoclipuri muzicale, coperți, reels de studio și editare video remote.',
    icon: 'video',
    tone: 'amber',
    seoTitle: 'Videoclipuri Muzicale, Visualizer & Coperți Artiști | HustleHub × WSOD.PROD',
    seoDescription:
      'Coperți grafice, visualizer animat, lyric video și videoclipuri muzicale 4K în parteneriat oficial HustleHub × WSOD.PROD. Bonus copertă gratuită și −25% reducere pentru artiștii care înregistrează la noi.',
    image: '/images/releases/arme-letale-cover.webp',
    summary:
      'O piesă bună are nevoie de un vizual pe măsură. Prin parteneriatul oficial HustleHub × WSOD.PROD, oferim pachet complet: copertă grafică, visualizer animat, lyric video, Reels de promovare și videoclipuri muzicale filmate 4K (exemple: WHITE, BARCA, PRESTO, ARME LETALE).',
    steps: [
      'Tragi piesa la Studio HustleHub București (condiție pentru beneficiile exclusive de parteneriat).',
      'Stabilim conceptul vizual împreună cu echipa WSOD.PROD: copertă single, visualizer/lyric video sau filmare 4K.',
      'Beneficiezi de eligibilitate pentru o copertă grafică BONUS GRATUITĂ și −25% reducere la primul tău video animat sau filmat.',
      'Primești materialele exportate în 4K / 9:16 Reels / 1:1 Spotify Canvas, gata de lansare.',
    ],
    included: [
      'Parteneriat direct HustleHub × WSOD.PROD (wsod.cloud / @wsod.prod)',
      'Eligibilitate copertă grafică BONUS GRATUITĂ (doar dacă ai înregistrat la HustleHub)',
      '−25% reducere la primul video animat sau videoclip filmat (doar pentru clienții HustleHub)',
      'Exporturi gata de YouTube, Instagram Reels, TikTok și Spotify',
    ],
    gearSlugs: ['acustica-control-room-vocal-booth', 'ableton-live-12-inginer'],
    faqs: [
      {
        q: 'Cum primesc coperta gratuită sau reducerea de 25% la video?',
        a: 'Ambele beneficii sunt valabile exclusiv dacă ai înregistrat piesa la Studio HustleHub. După sesiune, le scrii direct pe WhatsApp sau Instagram la @wsod.prod și menționezi că vii din partea HustleHub.',
      },
      {
        q: 'Ce tipuri de clipuri ați realizat împreună până acum?',
        a: 'Printre cele mai recente lansări HustleHub × WSOD.PROD se numără QAZ × Billy W — WHITE (visualizer animat), TRIG — BARCA (lyric video), QAZ — PRESTO (animație & copertă) și TRIG — ARME LETALE (videoclip oficial filmat).',
      },
      {
        q: 'Se pot filma și Reels chiar în interiorul studioului HustleHub?',
        a: 'Da! Control Room-ul are iluminare LED violet/caldă și design modern, perfecte pentru Reels de promovare, teaser-e și sesiuni foto.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau detalii despre Video / Foto / Copertă prin parteneriatul cu WSOD.PROD.',
  },
  {
    number: '06',
    id: 'workshop-uri',
    slug: 'workshop-uri-ableton-live-12',
    title: 'Workshop-uri 1:1',
    shortDesc: 'Mentorat producție muzicală și inginerie de sunet.',
    details:
      'Ședințe practice individuale în studio pe Ableton Live 12: structură de beat, înregistrare vocală curată, lanț de mixaj și pregătire de master.',
    icon: 'users',
    tone: 'violet',
    seoTitle: 'Workshop-uri 1:1 Producție Muzicală & Ableton Live 12 București | Studio HustleHub',
    seoDescription:
      'Ședințe practice individuale 1:1 de producție muzicală, mixaj vocal și inginerie de sunet pe Ableton Live 12 în București Sector 4, direct în Studio HustleHub.',
    image: '/images/gmaps_01_control_wide.webp',
    summary:
      'Vrei să înveți rapid, practic și fără teorie inutilă cum se construiește un beat modern, cum să tragi voce curat acasă sau cum să faci un mix & master care sună profi? Organizăm ședințe individuale 1:1 direct în Control Room-ul Studio HustleHub pe Ableton Live 12.',
    steps: [
      'Ne spui nivelul tău actual (începător sau intermediar) și ce vrei să stăpânești: beat-making, mixaj vocal, sound design sau master.',
      'Lucrăm 1:1 direct pe stația noastră Ableton Live 12 + monitoare EVE Audio SC207 (sau pe proiectele tale aduse pe laptop/stick).',
      'Construim pas cu pas lanțul tău de voce, tobe, 808 și mixaj, explicând de ce facem fiecare decizie.',
      'Pleci cu template-ul de proiect, notițe clare și exerciții concrete pentru piesele tale.',
    ],
    included: [
      'Mentorat 100% individual 1:1 cu inginer de sunet (10+ ani experiență)',
      'Practică reală în Control Room pe Ableton Live 12 și EVE Audio SC207',
      'Feedback aplicat direct pe proiectele și piesele tale',
      'Program flexibil (inclusiv seară/weekend, cu programare)',
    ],
    gearSlugs: ['ableton-live-12-inginer', 'eve-audio-sc207', 'casti-audio-technica-midi'],
    faqs: [
      {
        q: 'Trebuie să știu deja Ableton Live ca să particip la workshop?',
        a: 'Nu! Adaptăm ședința 1:1 exact nivelului tău — de la primii pași în Ableton Live 12 până la tehnici avansate de mixaj vocal și masterizare.',
      },
      {
        q: 'Pot aduce proiectele mele începute ca să lucrăm pe ele?',
        a: 'Da, chiar recomandăm asta! Învățarea direct pe piesele tale îți oferă rezultate imediate și un template pe care îl poți refolosi.',
      },
      {
        q: 'Cât durează o ședință de workshop 1:1?',
        a: 'O ședință standard durează 2 ore, iar în funcție de obiective putem stabili o singură sesiune intensivă sau un pachet de mai multe ședințe.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau detalii despre Workshop-urile 1:1 pe Ableton Live 12.',
  },
];

export const studioGallery = [
  {
    src: '/images/gmaps_07_control_neon.webp',
    tag: 'CAMERĂ CONTROL · NEON',
    title: 'Control Room · Mod Sesiune Nocturnă',
    alt: 'Control Room Studio HustleHub București cu iluminare LED violet, monitoare EVE Audio SC207 și stație Ableton 12',
    width: 1400,
    height: 1050,
  },
  {
    src: '/images/gmaps_01_control_wide.webp',
    tag: 'ILUMINARE HIBRIDĂ',
    title: 'Control Room & Acces Cabină Vocală',
    alt: 'Vedere panoramică Control Room HustleHub cu panouri acustice iluminate LED portocaliu și ușă spre cabina vocală',
    width: 1400,
    height: 1050,
  },
  {
    src: '/images/gmaps_08_vocal_booth.webp',
    tag: 'CABINĂ VOCALĂ',
    title: 'Cabină Vocală Tratată Acustic',
    alt: 'Cabină vocală Studio HustleHub cu microfon condenser Lewitt LCT 540 S, căști Audio-Technica și panouri acustice',
    width: 1050,
    height: 1400,
  },
  {
    src: '/images/gmaps_06_daw_amber.webp',
    tag: 'STAȚIE MIX & MASTER',
    title: 'Stație Mix & Master · Apollo Twin X',
    alt: 'Birou producție muzicală HustleHub cu monitor DAW Ableton 12, interfață Apollo Twin X și monitoare EVE Audio',
    width: 1400,
    height: 1050,
  },
  {
    src: '/images/gmaps_04_lounge.webp',
    tag: 'LOUNGE ARTIȘTI',
    title: 'Zonă Lounge & Tratament Acustic',
    alt: 'Zonă de relaxare artiști cu canapea, fotolii și panouri acustice cu iluminare ambientală la Studio HustleHub București',
    width: 1400,
    height: 1050,
  },
  {
    src: '/images/gmaps_03_control_warm.webp',
    tag: 'VEDERE DE ANSAMBLU',
    title: 'Spațiu Complet Tratat Acustic',
    alt: 'Vedere de ansamblu Studio HustleHub București cu panouri acustice iluminare caldă și zonă de lucru',
    width: 1400,
    height: 1050,
  },
];

export interface GearItem {
  slug: string;
  category: string;
  name: string;
  spec: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageBg: 'white' | 'dark';
  summary: string;
  whyItMatters: string[];
  specs: { label: string; value: string }[];
  useCases: string[];
  faqs: { q: string; a: string }[];
}

export const gearList: GearItem[] = [
  {
    slug: 'apollo-twin-x-heritage',
    category: 'INTERFAȚĂ AUDIO',
    name: 'Universal Audio Apollo Twin X Heritage',
    spec: 'Conversie de elită și preamplificare analogică Unison în timp real, cu latență aproape zero.',
    seoTitle: 'Universal Audio Apollo Twin X Heritage în Studio București | Studio HustleHub',
    seoDescription:
      'Înregistrează voce și instrumente prin Universal Audio Apollo Twin X Heritage cu preamplificare Unison și conversie 24-bit/192 kHz la Studio HustleHub București (Sector 4, Brâncoveanu).',
    image: '/images/gear/apollo-twin-x.webp?v=3',
    imageBg: 'white',
    summary:
      'Inima lanțului de înregistrare de la Studio HustleHub București este interfața Universal Audio Apollo Twin X Heritage. Oferă conversie AD/DA de clasă mastering și procesare UAD-2 DSP în timp real, astfel încât artistul își aude vocea deja curată, prezentă și mixată în căști, fără întârziere.',
    whyItMatters: [
      'Monitorizare în timp real cu latență aproape zero (sub 2 ms) prin preamplificatoare Unison și compresoare analogice emulare UAD (1176, LA-2A, Neve 1073).',
      'Gamă dinamică extinsă (127 dB D/A) care surprinde atât șoaptele, cât și pasajele agresive de trap, drill sau hip-hop fără distorsiuni.',
      'Integrare directă cu microfonul Lewitt LCT 540 S și Ableton Live 12 pentru o captare vocală gata de mix.',
    ],
    specs: [
      { label: 'Conversie AD/DA', value: '24-bit / 192 kHz (gamă dinamică 127 dB)' },
      { label: 'Preamplificatoare', value: '2 × Unison Mic/Line Preamps + intrare Hi-Z' },
      { label: 'Procesare internă', value: 'UAD-2 DSP Realtime Processing (Heritage Edition)' },
      { label: 'Conectivitate', value: 'Thunderbolt 3 ultra-low latency' },
      { label: 'Utilizare în studio', value: 'Captare vocală, tracking cu efecte în timp real, monitorizare' },
    ],
    useCases: ['Înregistrări vocale Trap & Drill', 'Hip-Hop & Pop', 'Voice-Over comercial', 'Tracking live cu Auto-Tune în timp real'],
    faqs: [
      {
        q: 'Pot înregistra cu Auto-Tune și compresie în timp real pe Apollo Twin X?',
        a: 'Da. Datorită procesării UAD-2 DSP a interfeței Universal Audio Apollo Twin X Heritage, poți auzi în căști vocea cu Auto-Tune, EQ și compresie fără întârziere (latență sub 2 ms).',
      },
      {
        q: 'Care este diferența față de o interfață audio de casă?',
        a: 'Conversia AD/DA de elită și preamplificatoarele Unison oferă un semnal vocal mult mai curat, dens și echilibrat din prima secundă, reducând drastic nevoia de corecții agresive în mixaj.',
      },
      {
        q: 'Este inclusă în prețul sesiunii la Studio HustleHub București?',
        a: 'Da, întregul lanț audio (Apollo Twin X Heritage + Lewitt LCT 540 S + Ableton Live 12 + inginer de sunet dedicat) este inclus în fiecare sesiune de înregistrare.',
      },
    ],
  },
  {
    slug: 'lewitt-lct-540-s',
    category: 'MICROFON VOCAL',
    name: 'Lewitt LCT 540 S',
    spec: 'Microfon condenser sub-zero self-noise, ideal pentru voci detaliate, rap, trap, pop și voice-over.',
    seoTitle: 'Înregistrări Vocale cu Microfon Lewitt LCT 540 S București | Studio HustleHub',
    seoDescription:
      'Microfon condenser de studio Lewitt LCT 540 S (sub-zero self-noise) în cabină tratată acustic la Studio HustleHub București. Voce cristalină pentru trap, rap, pop și voice-over.',
    image: '/images/gear/lewitt-lct-540s.webp?v=3',
    imageBg: 'white',
    summary:
      'Lewitt LCT 540 S este un microfon condenser cu diafragmă mare, faimos în studiourile moderne pentru zgomotul propriu sub pragul auzului uman (sub-zero self-noise). În cabina noastră vocală tratată acustic, captează fiecare nuanță a vocii fără fâșâit și fără reflexii.',
    whyItMatters: [
      'Zgomot propriu extrem de redus (4 dB-A) — ideal pentru voci moderne comprimate puternic în mix (Trap, Drill, Pop, R&B).',
      'Claritate excepțională în zona de medii-înalte, astfel încât vocea ta iese în față peste beat-uri cu bas greu fără să devină stridentă.',
      'Include shockmount dedicat și pop-filter magnetic pentru zero plozive (P/B) și zero vibrații.',
    ],
    specs: [
      { label: 'Tip capsulă', value: 'Condenser extern polarizat, diafragmă mare 1 inch (25.4 mm)' },
      { label: 'Caracteristică polară', value: 'Cardioid (izolare excelentă a vocii)' },
      { label: 'Zgomot propriu (Self-Noise)', value: '4 dB (A) — Sub-zero self-noise' },
      { label: 'SPL maxim', value: '136 dB SPL (nu intră în clipping pe voci puternice)' },
      { label: 'Accesorii în cabină', value: 'Shockmount Lewitt + pop-filter magnetic metalic' },
    ],
    useCases: ['Înregistrări vocale Rap & Trap', 'Voce Pop & R&B', 'Voice-Over TV / Radio / Reclame', 'Podcast & Audiobook'],
    faqs: [
      {
        q: 'De ce folosește Studio HustleHub microfonul Lewitt LCT 540 S?',
        a: 'Pentru că oferă un nivel de detaliu și transparență greu de egalat în categoria lui, cu zgomot propriu practic inexistent, ceea ce permite compresie vocală modernă curată pentru Spotify și YouTube.',
      },
      {
        q: 'Este bun Lewitt LCT 540 S și pentru voice-over sau reclame?',
        a: 'Da, fiind un microfon sub-zero self-noise montat într-o cabină vocală tratată acustic, este ideal pentru spoturi TV/radio, narare, reclame online și mesaje IVR.',
      },
      {
        q: 'Cu ce preamplificator este împerecheat microfonul în studio?',
        a: 'Lewitt LCT 540 S intră direct în preamplificatoarele Unison ale interfeței Universal Audio Apollo Twin X Heritage.',
      },
    ],
  },
  {
    slug: 'eve-audio-sc207',
    category: 'MONITORIZARE',
    name: 'EVE Audio SC207',
    spec: 'Monitoare active de studio cu tweeter AMT pentru transparență precisă în mixaj și masterizare.',
    seoTitle: 'Mix & Master pe Monitoare EVE Audio SC207 București | Studio HustleHub',
    seoDescription:
      'Mixaj și masterizare de precizie pe monitoare active EVE Audio SC207 cu tweeter AMT RS2 în Control Room tratat acustic la Studio HustleHub București.',
    image: '/images/gear/eve-sc207.webp?v=3',
    imageBg: 'white',
    summary:
      'Monitoarele active de studio EVE Audio SC207 (proiectate în Berlin) oferă o imagine stereo extrem de precisă datorită tweeter-ului Air Motion Transformer (AMT RS2) și woofer-ului SilverCone de 6.5 inch. Ne asigurăm astfel că piesa ta sună la fel de bine pe boxe de club, căști, telefon și mașină.',
    whyItMatters: [
      'Tweeter AMT RS2 ultra-rapid — dezvăluie instant sibilanța, tranzienții și detaliile fine din voce și percuție.',
      'Woofer SilverCone 6.5" cu amplificare 150W PWM — control curat al frecvențelor joase (808, sub-bass, kick) esențial pentru trap, drill și hip-hop.',
      'DSP integrat calibrat acustic pe camera de control HustleHub pentru traducere fidelă pe Spotify, Apple Music și YouTube.',
    ],
    specs: [
      { label: 'Configurație', value: 'Monitor activ de studio pe 2 căi (bi-amplificat)' },
      { label: 'Woofer / Tweeter', value: '6.5" SilverCone + Tweeter AMT RS2' },
      { label: 'Răspuns în frecvență', value: '44 Hz – 21 kHz (−3 dB)' },
      { label: 'Putere amplificare', value: '150 W total per monitor (100 W LF + 50 W HF)' },
      { label: 'Nivel maxim', value: '106 dB SPL @ 1m' },
    ],
    useCases: ['Mixaj profesional Trap, Drill, Hip-Hop, Pop', 'Masterizare la standarde Spotify & Apple Music', 'Producție & sound design de 808', 'Ascultare critică cu artistul în studio'],
    faqs: [
      {
        q: 'De ce contează monitoarele de studio pentru piesa mea?',
        a: 'Boxele obișnuite colorează sunetul și ascund problemele de bas sau voce. Pe EVE Audio SC207 într-o cameră tratată acustic, auzim exact echilibrul real astfel încât piesa să sune puternic și curat pe orice sistem.',
      },
      {
        q: 'Pot asculta comparația Înainte și După Master la voi?',
        a: 'Da, poți asculta direct pe pagina noastră /audio piese reale HustleHub Music (WHITE, PRESTO, BARCA, ARME LETALE) mixate și masterizate pe acest sistem.',
      },
      {
        q: 'Oferiți și mix & master remote pe acest setup?',
        a: 'Da, poți trimite trackout-urile (stems) online și lucrăm mix & master complet în Control Room pe EVE Audio SC207, cu revizii incluse.',
      },
    ],
  },
  {
    slug: 'casti-audio-technica-midi',
    category: 'CĂȘTI & CONTROL',
    name: 'Audio-Technica + Clapă MIDI',
    spec: 'Monitorizare închisă fără bleed în cabină + controler MIDI pentru producție rapidă în studio.',
    seoTitle: 'Căști Studio Audio-Technica & Controler MIDI București | Studio HustleHub',
    seoDescription:
      'Căști închise Audio-Technica fără bleed în cabina vocală și controler MIDI pentru producție beat-uri custom la Studio HustleHub București.',
    image: '/images/gmaps_06_daw_amber.webp',
    imageBg: 'dark',
    summary:
      'În cabina vocală folosim căști închise de referință Audio-Technica, astfel încât negativul să nu scape (zero bleed) în microfonul condenser Lewitt LCT 540 S. În Control Room, clapa MIDI permite construirea rapidă de melodii, acorduri, bassline-uri și beat-uri originale pe loc, împreună cu artistul.',
    whyItMatters: [
      'Căști studio închise cu izolare acustică puternică — vocea trasă rămâne 100% curată, fără scurgeri de metronom sau beat în microfon.',
      'Confort ridicat pentru sesiuni lungi de înregistrare sau voice-over, cu răspuns clar în frecvențe.',
      'Controler MIDI integrat nativ în Ableton Live 12 pentru producție rapidă de instrumentale custom (Trap, Drill, Pop, Reggaeton, Afrotrap).',
    ],
    specs: [
      { label: 'Monitorizare cabină', value: 'Căști studio închise Audio-Technica (zero bleed)' },
      { label: 'Control producție', value: 'Clapă / controler MIDI integrat cu Ableton Live 12' },
      { label: 'Rute separate', value: 'Mix dedicat de căști pentru artist vs. monitoare Control Room' },
      { label: 'Aplicație', value: 'Tracking vocal curat, producție beat-uri custom, aranjament live' },
    ],
    useCases: ['Înregistrări vocale curate fără bleed', 'Construire beat-uri custom de la zero în studio', 'Sesiuni de songwriting & compoziție', 'Voice-over & podcast'],
    faqs: [
      {
        q: 'De ce sunt importante căștile închise la înregistrarea vocii?',
        a: 'Un microfon condenser sensibil precum Lewitt LCT 540 S ar capta sunetul din căști deschise. Căștile închise Audio-Technica izolează negativul astfel încât vocea să poată fi mixată curat.',
      },
      {
        q: 'Putem compune un beat original pe loc în studio?',
        a: 'Da. Cu ajutorul controlerului MIDI, librăriilor de sunete și Ableton Live 12, putem crea un beat custom adaptat exact vocii și vibe-ului tău.',
      },
      {
        q: 'Trebuie să vin cu căștile mele?',
        a: 'Nu, studioul este complet echipat cu căști profesionale de monitorizare și tot ce ai nevoie pentru sesiune.',
      },
    ],
  },
  {
    slug: 'ableton-live-12-inginer',
    category: 'DAW & PRODUCȚIE',
    name: 'Ableton Live 12 + Inginer Dedicat',
    spec: 'Fiecare sesiune include inginer de sunet specializat și pachet complet de procesare analog & digital.',
    seoTitle: 'Sesiuni Ableton Live 12 cu Inginer de Sunet Dedicat București | Studio HustleHub',
    seoDescription:
      'Înregistrări vocale, producție muzicală și workshop-uri 1:1 pe Ableton Live 12 cu inginer de sunet dedicat inclus în fiecare sesiune la Studio HustleHub București.',
    image: '/images/gear/ableton-live-12.webp?v=3',
    imageBg: 'white',
    summary:
      'Nu trebuie să știi tehnică audio ca să scoți un sunet profesionist. La Studio HustleHub, fiecare sesiune include un inginer de sunet cu peste 10 ani experiență, lucrând rapid pe Ableton Live 12 Suite cu o librărie completă de plugin-uri de top (UAD, FabFilter, Waves, Soundtoys, Autotune).',
    whyItMatters: [
      'Workflow ultra-rapid în Ableton Live 12 — nu pierzi inspirația așteptând setări tehnice; dublele, ad-lib-urile și comping-ul se fac pe loc.',
      'Inginer de sunet dedicat inclus în fiecare sesiune: te ghidează pe dicție, timing, nivel și energie în cabină.',
      'Oferim și workshop-uri 1:1 practice în studio pentru artiști și producători care vor să învețe Ableton Live 12, structură de beat și mixaj vocal.',
    ],
    specs: [
      { label: 'DAW principal', value: 'Ableton Live 12 Suite' },
      { label: 'Personal inclus', value: 'Inginer de sunet dedicat (10+ ani experiență)' },
      { label: 'Procesare', value: 'Plugin-uri UAD Realtime + suită completă mix & master' },
      { label: 'Livrabile', value: 'Export WAV 24-bit, MP3 320 kbps, trackout / stems la cerere' },
      { label: 'Program', value: 'Disponibil 24/7 cu programare prealabilă' },
    ],
    useCases: ['Sesiuni complete înregistrare + mix/master', 'Producție beat-uri custom', 'Workshop-uri 1:1 Ableton Live 12', 'Editare vocală & comping rapid'],
    faqs: [
      {
        q: 'Inginerul de sunet este inclus în prețul sesiunii?',
        a: 'Da. La Studio HustleHub toate sesiunile se desfășoară exclusiv cu inginer de sunet dedicat inclus (nu închiriem camera fără inginer).',
      },
      {
        q: 'Dacă am proiectul sau negativul făcut în alt DAW (FL Studio, Logic), putem lucra?',
        a: 'Sigur! Adu negativul în format WAV/MP3 (sau stems separate) pe stick, link sau WhatsApp și îl importăm instant în Ableton Live 12.',
      },
      {
        q: 'Faceți și meditații / workshop-uri 1:1 pe Ableton Live 12?',
        a: 'Da, organizăm ședințe individuale 1:1 în studio unde lucrăm practic pe beat-uri, înregistrare vocală și lanț de mixaj.',
      },
    ],
  },
  {
    slug: 'acustica-control-room-vocal-booth',
    category: 'ACUSTICĂ',
    name: 'Control Room & Cabină Vocală Tratate',
    spec: 'Spațiu complet tratat acustic, cu panouri din lemn și absorbție calibrată, plus zonă de lounge.',
    seoTitle: 'Cabină Vocală & Control Room Tratate Acustic București Sector 4 | Studio HustleHub',
    seoDescription:
      'Studio de înregistrări complet tratat acustic în București Sector 4 (Intrarea Crișul Alb 17, lângă metrou Constantin Brâncoveanu): Control Room, Vocal Booth izolat și Artist Lounge.',
    image: '/images/gmaps_08_vocal_booth.webp',
    imageBg: 'dark',
    summary:
      'Calitatea unei înregistrări începe cu camera. Studio HustleHub București (Intrarea Crișul Alb 17, Sector 4, lângă metrou Constantin Brâncoveanu) dispune de Control Room și Cabină Vocală (Vocal Booth) complet separate și tratate acustic cu panouri din lemn, burete piramidal și bass traps, plus o zonă confortabilă de Artist Lounge.',
    whyItMatters: [
      'Cabină vocală izolată cu geam dublu spre Control Room — zero ecou de cameră, zero zgomot stradal, comunicare vizuală directă cu inginerul.',
      'Control Room tratat acustic cu panouri absorbante și iluminare ambientală LED/caldă pentru vibe creativ și decizii corecte de mix.',
      'Acces ultra-ușor: lângă metrou Constantin Brâncoveanu, parcare gratuită, Wi-Fi gratuit și program 24/7 cu programare.',
    ],
    specs: [
      { label: 'Zone studio', value: 'Control Room A + Cabină Vocală (Vocal Booth) + Artist Lounge' },
      { label: 'Tratament acustic', value: 'Panouri absorbante cu ramă din lemn, burete acustic, bass traps' },
      { label: 'Adresă', value: 'Intrarea Crișul Alb 17, Sector 4, București (Metrou Brâncoveanu)' },
      { label: 'Facilități', value: 'Parcare gratuită, Wi-Fi gratuit, plată card/cash, program 24/7' },
      { label: 'Evaluare clienți', value: '5.0★ din 58 recenzii reale pe Google Maps' },
    ],
    useCases: ['Înregistrări vocale fără reflexii', 'Mix & Master precis', 'Voice-over curat pentru media', 'Filmări Reels & sesiuni foto în studio'],
    faqs: [
      {
        q: 'Pot vedea cum arată studioul înainte să fac programare?',
        a: 'Da! Poți explora studioul chiar acum din browser prin Turul Virtual 360° (/tur-360) sau galeria foto reală (/tur-virtual).',
      },
      {
        q: 'Unde este situat Studio HustleHub și există loc de parcare?',
        a: 'Suntem pe Intrarea Crișul Alb 17, Sector 4, București, foarte aproape de stația de metrou Constantin Brâncoveanu, cu parcare gratuită disponibilă.',
      },
      {
        q: 'Pot veni cu un prieten sau videograf la sesiune?',
        a: 'Da, zona noastră de Artist Lounge are fotolii și spațiu dedicat, iar dacă vrei să filmezi Reels sau content de studio, iluminarea LED și estetica camerei sunt pregătite pentru asta.',
      },
    ],
  },
];

export const genres = [
  'Trap',
  'Drill',
  'Hip-Hop',
  'Pop',
  'Reggaeton',
  'Afrotrap',
  'Phunk',
  'Voice-Over',
  'R&B',
  'Boom Bap',
  'Melodic Rap',
  'Dance-Pop',
  'House',
  'Podcast',
  'Acoustic',
  'Dubbing',
];

export const wsodCollab = {
  name: 'WSOD.PROD',
  handle: '@wsod.prod',
  url: 'https://wsod.cloud',
  instagramUrl: 'https://www.instagram.com/wsod.prod/',
  whatsappCoverHref:
    'https://wa.me/40727205689?text=Salut%20WSOD.PROD!%20Am%20%C3%AEnregistrat%20la%20Studio%20HustleHub%20%C8%99i%20vreau%20s%C4%83%20%C3%AEntreb%20dac%C4%83%20sunt%20eligibil%20pentru%20coperta%20bonus%20gratuit%C4%83!',
  whatsappVideoHref:
    'https://wa.me/40727205689?text=Salut%20WSOD.PROD!%20Vin%20din%20partea%20Studio%20HustleHub%20%C8%99i%20vreau%20reducerea%20de%2025%25%20pentru%20primul%20meu%20video%20%2F%20anima%C8%9Bie!',
};

export interface AudioCatalogTrack {
  id: string;
  title: string;
  artist: string;
  version: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeSrc?: string;
  afterSrc: string;
  cover?: string;
  fanLink?: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  spotifyUrl?: string;
}

export interface VideoRelease {
  id: string;
  title: string;
  artist: string;
  format: string;
  cover: string;
  youtubeUrl: string;
  fanLink: string;
  embedType: 'mp4' | 'youtube' | 'link';
  mp4Src?: string;
  youtubeId?: string;
}

export const videoReleases: VideoRelease[] = [
  {
    id: 'white',
    title: 'WHITE',
    artist: 'QAZ × Billy W',
    format: 'Copertă & Visualizer Animație',
    cover: '/images/releases/white-cover.webp',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    fanLink: 'https://hustlehub.bfan.link/white',
    embedType: 'mp4',
    mp4Src: 'https://wsod.cloud/media/visualizer/white_full_720p.mp4',
  },
  {
    id: 'barca',
    title: 'BARCA',
    artist: 'TRIG',
    format: 'Lyric Video & Copertă',
    cover: '/images/releases/barca-cover.webp',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    fanLink: 'https://trig.bfan.link/barca',
    embedType: 'mp4',
    mp4Src: 'https://wsod.cloud/media/barca/barca_full_720p.mp4',
  },
  {
    id: 'presto',
    title: 'PRESTO',
    artist: 'QAZ',
    format: 'Video Animație & Copertă',
    cover: '/images/releases/presto-cover.webp?v=3',
    youtubeUrl: 'https://www.youtube.com/watch?v=ALZzTWzbtjM',
    fanLink: 'https://qaz.bfan.link/presto',
    embedType: 'youtube',
    youtubeId: 'ALZzTWzbtjM',
  },
  {
    id: 'arme-letale',
    title: 'ARME LETALE',
    artist: 'TRIG',
    format: 'Videoclip Oficial Filmat',
    cover: '/images/releases/arme-letale-cover.webp',
    youtubeUrl: 'https://youtu.be/HXWOcAjC_aI',
    fanLink: 'https://trig.bfan.link/arme-letale',
    embedType: 'youtube',
    youtubeId: 'HXWOcAjC_aI',
  },
];

export const audioCatalog: AudioCatalogTrack[] = [
  {
    id: 'white',
    title: 'WHITE',
    artist: 'QAZ × Billy W',
    version: 'MST NEW 3 · Final',
    beforeLabel: 'Master V2',
    afterLabel: 'Master Final',
    beforeSrc: '/audio/white-v2.mp3',
    afterSrc: '/audio/white.mp3',
    cover: '/images/releases/white-sq.webp',
    fanLink: 'https://hustlehub.bfan.link/white',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    instagramUrl: 'https://www.instagram.com/qazhitmaker/',
    spotifyUrl: 'https://open.spotify.com/artist/0qPlMCIWuFilDJQs8SOImj',
  },
  {
    id: 'presto',
    title: 'PRESTO',
    artist: 'QAZ',
    version: 'MST FINAL SF',
    beforeLabel: 'Master V2',
    afterLabel: 'Master Final SF',
    beforeSrc: '/audio/presto-v2.mp3',
    afterSrc: '/audio/presto.mp3',
    cover: '/images/releases/presto-sq.webp',
    fanLink: 'https://qaz.bfan.link/presto',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    instagramUrl: 'https://www.instagram.com/qazhitmaker/',
    spotifyUrl: 'https://open.spotify.com/artist/3NOF21tgNukoHfSmQlUxBQ',
  },
  {
    id: 'barca',
    title: 'BARCA',
    artist: 'TRIG',
    version: 'MASTER FINAL NEW',
    beforeLabel: 'Master V2',
    afterLabel: 'Master Final',
    beforeSrc: '/audio/barca-v2.mp3',
    afterSrc: '/audio/barca.mp3',
    cover: '/images/releases/barca-sq.webp',
    fanLink: 'https://trig.bfan.link/barca',
    youtubeUrl: 'https://www.youtube.com/@HustleHubMusic',
    instagramUrl: 'https://www.instagram.com/trig.hhm/',
    spotifyUrl: 'https://open.spotify.com/artist/7qtoczsz5l4zGH7MLXiOYn',
  },
  {
    id: 'arme-letale',
    title: 'ARME LETALE',
    artist: 'TRIG',
    version: 'Master Oficial',
    afterLabel: 'Master Oficial',
    afterSrc: '/audio/arme-letale.mp3',
    cover: '/images/releases/arme-letale-sq.webp',
    fanLink: 'https://trig.bfan.link/arme-letale',
    youtubeUrl: 'https://youtu.be/HXWOcAjC_aI',
    instagramUrl: 'https://www.instagram.com/trig.hhm/',
    spotifyUrl: 'https://open.spotify.com/artist/7qtoczsz5l4zGH7MLXiOYn',
  },
  { id: 'rational', title: 'Rațional', artist: 'TRIG', version: 'MST 3', afterSrc: '/audio/rational.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'rational-2', title: 'Rațional II', artist: 'TRIG', version: 'MST 3', afterSrc: '/audio/rational-2.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'tentatii', title: 'Tentații', artist: 'TRIG', version: 'MST 3', afterSrc: '/audio/tentatii.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'nui', title: 'Nu-i întâmplător', artist: 'TRIG', version: 'MST 3', afterSrc: '/audio/nui-intamplator.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'fucked-up', title: 'Fucked Up', artist: 'TRIG', version: 'MST 3', afterSrc: '/audio/fucked-up.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'vindecare', title: 'Vindecare', artist: 'TRIG × QAZ', version: 'Master', afterSrc: '/audio/vindecare.mp3', cover: '/images/releases/ratiune-vs-iubire-sq.webp?v=2', fanLink: 'https://trig.bfan.link/ratiune-vs-iubire', instagramUrl: 'https://www.instagram.com/trig.hhm/', spotifyUrl: 'https://open.spotify.com/album/6R4mdVCDE1EZDqQ8MxiR5w' },
  { id: 'garduri-inalte', title: 'Garduri Înalte', artist: 'Billy W', version: 'MST Proba', afterSrc: '/audio/garduri-inalte.mp3', cover: '/images/releases/garduri-inalte-sq.webp?v=2', fanLink: 'https://hustlehub.bfan.link/garduri-inalte', instagramUrl: 'https://www.instagram.com/billynewwave/', spotifyUrl: 'https://open.spotify.com/artist/0qPlMCIWuFilDJQs8SOImj' },
  { id: 'mamacita', title: 'Mamacita', artist: 'QAZ', version: 'MST Proba', afterSrc: '/audio/mamacita.mp3', cover: '/images/releases/mamacita-sq.webp', instagramUrl: 'https://www.instagram.com/qazhitmaker/', spotifyUrl: 'https://open.spotify.com/artist/3NOF21tgNukoHfSmQlUxBQ' },
];

export interface ChatMessage {
  from: 'client' | 'studio';
  text?: string;
  img?: string;
  imgAlt?: string;
  videoId?: string;
  imgHref?: string;
  imgBadge?: string;
  time: string;
}

export interface ServiceChatFlow {
  serviceId: string;
  number: string;
  title: string;
  contactName: string;
  avatar: string;
  draft: string;
  whatsappHref: string;
  messages: ChatMessage[];
}

export const serviceChats: ServiceChatFlow[] = [
  {
    serviceId: 'inregistrari-vocale',
    number: '01',
    title: 'Înregistrări Vocale',
    contactName: 'Studio HustleHub',
    avatar: '/images/logo-hustlehub-sm.webp',
    draft: 'Salut! Vreau să rezerv o sesiune de înregistrări vocale.',
    whatsappHref: 'https://wa.me/40790758134?text=Salut!%20Vreau%20s%C4%83%20rezerv%20o%20sesiune%20de%20%C3%AEnregistr%C4%83ri%20vocale%20la%20Studio%20HustleHub.',
    messages: [
      { from: 'client', text: 'Salut! Vreau să vin să trag o piesă la voi. Trebuie să aduc ceva?', time: '14:12' },
      { from: 'studio', text: 'Salut! 🎙️ Doar instrumentalul (WAV sau MP3) și versurile. De restul ne ocupăm noi.', time: '14:12' },
      { from: 'studio', img: '/images/gmaps_08_vocal_booth.webp', imgAlt: 'Cabină vocală HustleHub', imgHref: '/tur-360', imgBadge: 'Vezi în Tur 360° ↗', text: 'Tragi în cabină tratată acustic cu microfon Lewitt LCT 540 S + Apollo Twin X Heritage, iar inginerul nostru stă cu tine pe toată sesiunea (Ableton 12).', time: '14:13' },
      { from: 'client', text: 'Super! Când aveți liber și unde sunteți exact?', time: '14:13' },
      { from: 'studio', text: 'Lucrăm 24/7 cu programare pe Intrarea Crișul Alb 17 (lângă metrou Constantin Brâncoveanu, ai și parcare gratuită). Zi-mi ziua și ora și te trecem! 🔥', time: '14:14' },
    ],
  },
  {
    serviceId: 'productie-beaturi',
    number: '02',
    title: 'Producție & Beat-uri',
    contactName: 'Studio HustleHub',
    avatar: '/images/logo-hustlehub-sm.webp',
    draft: 'Salut! Vreau un beat custom / instrumental original.',
    whatsappHref: 'https://wa.me/40790758134?text=Salut!%20Vreau%20un%20beat%20custom%20%2F%20instrumental%20original%20la%20Studio%20HustleHub.',
    messages: [
      { from: 'client', text: 'Salut! Faceți și beat-uri custom de la zero? Am un vibe gen trap/drill.', time: '16:04' },
      { from: 'studio', text: 'Da, facem! Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk — plus muzică originală pt aplicații sau social media.', time: '16:04' },
      { from: 'studio', img: '/images/gmaps_06_daw_amber.webp', imgAlt: 'Stație producție Ableton 12', imgBadge: 'STUDIO BUCUREȘTI', text: 'Ne trimiți 1–2 piese de referință sau o idee trasă pe telefon, iar producătorul nostru construiește instrumentalul exact pe vocea ta.', time: '16:05' },
      { from: 'client', text: 'Pot să fiu și în studio când îl facem?', time: '16:05' },
      { from: 'studio', text: 'Normal! Putem lucra live în studio sau remote. La final primești WAV + stem-uri separate gata de tras voce și lansare.', time: '16:06' },
    ],
  },
  {
    serviceId: 'mix-master',
    number: '03',
    title: 'Mix & Master',
    contactName: 'Studio HustleHub',
    avatar: '/images/logo-hustlehub-sm.webp',
    draft: 'Salut! Am o piesă de mixat și masterizat.',
    whatsappHref: 'https://wa.me/40790758134?text=Salut!%20Am%20o%20pies%C4%83%20de%20mixat%20%C8%99i%20masterizat.%20Cum%20proced%C4%83m%3F',
    messages: [
      { from: 'client', text: 'Salut! Faceți mix & master și remote dacă am tras vocile acasă sau în alt studio?', time: '18:20' },
      { from: 'studio', text: 'Da, 100%! Lucrăm atât în studio, cât și remote cu artiști din toată țara.', time: '18:20' },
      { from: 'studio', img: '/images/gmaps_01_control_wide.webp', imgAlt: 'Control Room HustleHub', imgBadge: 'STUDIO BUCUREȘTI', text: 'Ne trimiți stem-urile (piste separate WAV, fără efecte) pe Drive/WeTransfer. Facem curățare, EQ, compresie, spațializare și master pe monitoare EVE Audio SC207.', time: '18:21' },
      { from: 'client', text: 'Și dacă vreau o mică modificare după?', time: '18:21' },
      { from: 'studio', text: 'Primești varianta de probă, ne zici feedback-ul și livrăm masterul final la loudness competitiv pentru Spotify, Apple Music și YouTube. Poți asculta exemple chiar mai jos la secțiunea Audio! 🎧', time: '18:22' },
    ],
  },
  {
    serviceId: 'voice-over-podcast',
    number: '04',
    title: 'Voice-Over & Podcast',
    contactName: 'Studio HustleHub',
    avatar: '/images/logo-hustlehub-sm.webp',
    draft: 'Salut! Vreau o sesiune de voice-over / podcast.',
    whatsappHref: 'https://wa.me/40790758134?text=Salut!%20Vreau%20o%20sesiune%20de%20voice-over%20%2F%20podcast%20la%20Studio%20HustleHub.',
    messages: [
      { from: 'client', text: 'Salut! Pot înregistra la voi un voice-over pentru o reclamă / episod de podcast?', time: '11:30' },
      { from: 'studio', text: 'Sigur! Înregistrăm voice-over pt reclame TV/radio, YouTube, podcasturi, audiobook-uri și mesaje telefonice (IVR).', time: '11:30' },
      { from: 'studio', img: '/images/gmaps_08_vocal_booth.webp', imgAlt: 'Cabină vocală izolată acustic', imgBadge: 'STUDIO BUCUREȘTI', text: 'Cabina e izolată complet (fără ecou sau zgomot de fond), iar cu Lewitt LCT 540 S vocea iese extrem de clară din prima.', time: '11:31' },
      { from: 'client', text: 'Îmi și curățați audio-ul la final?', time: '11:31' },
      { from: 'studio', text: 'Da — îți livrăm fișierul WAV/MP3 curățat, egalizat și gata de urcat pe platforme sau trimis la montaj.', time: '11:32' },
    ],
  },
  {
    serviceId: 'video-foto-artisti',
    number: '05',
    title: 'Video & Foto Artiști',
    contactName: 'HustleHub × WSOD.PROD',
    avatar: '/images/logo-wsod.webp',
    draft: 'Salut! Vin de la HustleHub și vreau copertă / video.',
    whatsappHref: 'https://wa.me/40727205689?text=Salut%20WSOD.PROD!%20Vin%20din%20partea%20Studio%20HustleHub%20%C8%99i%20m%C4%83%20intereseaz%C4%83%20coperta%20bonus%20%2F%20reducerea%20de%2025%25%20la%20video!',
    messages: [
      { from: 'client', text: 'Salut! Am tras piesa la HustleHub, mă puteți ajuta și cu copertă sau videoclip?', time: '20:10' },
      { from: 'studio', text: 'Da! Partea de grafică, coperți și video o facem în colaborare directă cu WSOD.PROD (@wsod.prod).', time: '20:10' },
      { from: 'studio', img: '/images/releases/white-cover.webp', imgAlt: 'WHITE visualizer', videoId: 'white', imgBadge: 'Redă video ▶', text: '🎁 Bonus: dacă înregistrezi la HustleHub, poți fi eligibil pentru o copertă (cover image) GRATUITĂ de la WSOD.PROD — doar le scrii și întrebi!', time: '20:11' },
      { from: 'studio', img: '/images/releases/arme-letale-cover.webp', imgAlt: 'ARME LETALE videoclip', videoId: 'arme-letale', imgBadge: 'Redă video ▶', text: '🎬 În plus, ai −25% reducere la primul tău video animat (visualizer / lyric video) sau videoclip filmat dacă vii din partea HustleHub.', time: '20:11' },
      { from: 'client', text: 'Tare! Scriu direct acum.', time: '20:12' },
    ],
  },
  {
    serviceId: 'workshop-uri',
    number: '06',
    title: 'Workshop-uri 1:1',
    contactName: 'Studio HustleHub',
    avatar: '/images/logo-hustlehub-sm.webp',
    draft: 'Salut! Vreau detalii despre workshop-urile 1:1.',
    whatsappHref: 'https://wa.me/40790758134?text=Salut!%20Vreau%20detalii%20despre%20workshop-urile%201%3A1%20de%20produc%C8%9Bie%20%2F%20mix%20%26%20master.',
    messages: [
      { from: 'client', text: 'Salut! Sunt la început pe Ableton și vreau să învăț să fac beat-uri și să-mi mixez vocea.', time: '15:40' },
      { from: 'studio', text: 'Super! Facem ședințe practice 1:1 direct în studio pe Ableton Live 12, exact pe nivelul tău (începător sau intermediar).', time: '15:40' },
      { from: 'studio', img: '/images/gmaps_03_control_warm.webp', imgAlt: 'Studio HustleHub București', imgBadge: 'STUDIO BUCUREȘTI', text: 'Lucrăm aplicat pe o piesă reală: structură de beat, cum tragi vocea corect, lanț de mixaj vocal și pregătire de master.', time: '15:41' },
      { from: 'client', text: 'Pot să aduc și un proiect început de mine?', time: '15:41' },
      { from: 'studio', text: 'Chiar recomandăm! Așa pleci acasă cu proiectul tău sunând mult mai bine și cu pașii clari de aplicat pe viitor.', time: '15:42' },
    ],
  },
];

export const faqs = [
  {
    q: 'Unde se află Studio HustleHub București și cum ajung?',
    a: 'Studioul este situat pe Intrarea Crișul Alb 17, Sector 4, București (cod poștal 040726), la câteva minute de mers pe jos de stația de metrou Constantin Brâncoveanu. Ai și parcare gratuită disponibilă la locație și pe stradă.',
  },
  {
    q: 'Ce program aveți și cum rezerv o sesiune?',
    a: 'Studioul este disponibil 24/7 pe bază de programare prealabilă. Poți rezerva direct pe WhatsApp sau telefonic la 0790 758 134, ori printr-un mesaj pe Instagram @hustlehubmusic.ro.',
  },
  {
    q: 'Sesiunile includ inginer de sunet?',
    a: 'Da. Fiecare sesiune de înregistrare se desfășoară împreună cu un inginer de sunet specializat pe Ableton Live 12, astfel încât să te concentrezi 100% pe interpretare și vibe.',
  },
  {
    q: 'Oferiți servicii de mix & master remote?',
    a: 'Da, lucrăm atât în studio, cât și remote cu artiști din toată țara și din străinătate. Ne trimiți stem-urile sau proiectul, iar noi livrăm mixajul și masterul gata pentru Spotify, Apple Music și YouTube.',
  },
  {
    q: 'Se poate închiria studioul pentru repetiții de trupă?',
    a: 'Nu. Studio HustleHub este dedicat exclusiv sesiunilor profesionale de înregistrări vocale, producție muzicală, mix & master, voice-over și workshop-uri 1:1.',
  },
  {
    q: 'Mă puteți ajuta și cu beat-uri custom sau videoclip / poze?',
    a: 'Da. Producătorii noștri creează instrumentale custom (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk), iar prin partenerii noștri foto/video asigurăm și ședințe foto, reels de studio și videoclipuri muzicale.',
  },
];
