export const studio = {
  brandName: 'Studio HustleHub București',
  shortName: 'HUSTLEHUB',
  mapsName: 'Studio Inregistrari HustleHub Music Romania',
  domain: 'https://hustlehub.ro',
  tagline: 'Sunetul care definește hitul tău.',
  description:
    'Studio de înregistrări și producție muzicală profesională în București (lângă metrou Constantin Brâncoveanu). Înregistrări vocale, beat-uri custom, mix & master, voice-over, foto/video artiști și workshop-uri 1:1. Peste 10 ani experiență.',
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
  mapsUrl: 'https://maps.app.goo.gl/sF3QXjNpRQnsJALJA',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Intrarea+Crisul+Alb+17,+040726+Bucuresti&t=&z=16&ie=UTF8&iwloc=&output=embed',
  socials: {
    instagramHandle: '@hustlehubmusic.ro',
    instagramUrl: 'https://www.instagram.com/hustlehubmusic.ro/',
    tiktokHandle: '@hustlehubmusic.ro',
    tiktokUrl: 'https://www.tiktok.com/@hustlehubmusic.ro',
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
  title: string;
  shortDesc: string;
  details: string;
  icon: 'mic' | 'music' | 'sliders' | 'podcast' | 'video' | 'users';
  featured?: boolean;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    id: 'inregistrari-vocale',
    title: 'Înregistrări Vocale',
    shortDesc: 'Cabine tratate acustic, microfoane studio high-end.',
    details:
      'Sesiuni profesionale cu inginer de sunet dedicat pe Ableton 12, microfon Lewitt LCT 540 S și preamplificare Universal Audio Apollo Twin X Heritage.',
    icon: 'mic',
    featured: true,
  },
  {
    number: '02',
    id: 'productie-beaturi',
    title: 'Producție & Beat-uri',
    shortDesc: 'Instrumentale custom, aranjament muzical complet.',
    details:
      'Beat-uri originale adaptate vocii și stilului tău (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk) și muzică originală pentru aplicații, social media sau meditație.',
    icon: 'music',
  },
  {
    number: '03',
    id: 'mix-master',
    title: 'Mix & Master',
    shortDesc: 'Sound profesional, loudness competitiv pe platforme.',
    details:
      'Mixaj și masterizare la standarde Spotify, Apple Music și YouTube. Disponibil atât direct în studio, cât și în regim remote, oriunde te-ai afla.',
    icon: 'sliders',
  },
  {
    number: '04',
    id: 'voice-over-podcast',
    title: 'Voice-Over & Podcast',
    shortDesc: 'Înregistrări audio clare pentru media și podcasturi.',
    details:
      'Voce curată, fără reflexii, pentru reclame TV/radio, spoturi online, YouTube, podcasturi, audiobook-uri și mesaje telefonice IVR.',
    icon: 'podcast',
  },
  {
    number: '05',
    id: 'video-foto-artisti',
    title: 'Video & Foto Artiști',
    shortDesc: 'Sesiuni foto, clipuri de studio, content promo.',
    details:
      'Colaborare directă cu videografi și fotografi de top pentru videoclipuri muzicale, coperți, reels de studio și editare video remote.',
    icon: 'video',
  },
  {
    number: '06',
    id: 'workshop-uri',
    title: 'Workshop-uri 1:1',
    shortDesc: 'Mentorat producție muzicală și inginerie de sunet.',
    details:
      'Ședințe practice individuale în studio pe Ableton Live 12: structură de beat, înregistrare vocală curată, lanț de mixaj și pregătire de master.',
    icon: 'users',
  },
];

export const gearList = [
  {
    category: 'INTERFAȚĂ AUDIO',
    name: 'Universal Audio Apollo Twin X Heritage',
    spec: 'Conversie de elită și preamplificare analogică Unison în timp real, cu latență aproape zero.',
  },
  {
    category: 'MICROFON VOCAL',
    name: 'Lewitt LCT 540 S',
    spec: 'Microfon condenser sub-zero self-noise, ideal pentru voci detaliate, rap, trap, pop și voice-over.',
  },
  {
    category: 'MONITORIZARE',
    name: 'EVE Audio SC207',
    spec: 'Monitoare active de studio cu tweeter AMT pentru transparență precisă în mixaj și masterizare.',
  },
  {
    category: 'CĂȘTI & CONTROL',
    name: 'Audio-Technica + Clapă MIDI',
    spec: 'Monitorizare închisă fără bleed în cabină + controler MIDI pentru producție rapidă în studio.',
  },
  {
    category: 'DAW & WORKFLOW',
    name: 'Ableton Live 12 + Inginer Dedicat',
    spec: 'Fiecare sesiune include inginer de sunet specializat și pachet complet de procesare analog & digital.',
  },
  {
    category: 'ACUSTICĂ',
    name: 'Control Room & Vocal Booth Tratate',
    spec: 'Spațiu complet tratat acustic, cu panouri din lemn și absorbție calibrată, plus zonă de lounge.',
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
];

export const faqs = [
  {
    q: 'Unde se află Studio HustleHub București și cum ajung?',
    a: 'Studioul este situat pe Intrarea Crișul Alb 17, Sector 4, București (cod poștal 040726), la câteva minute de mers pe jos de stația de metrou Constantin Brâncoveanu.',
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
