export const studio = {
  brandName: 'Studio HustleHub București',
  shortName: 'HUSTLEHUB',
  mapsName: 'Studio Inregistrari HustleHub Music Romania',
  domain: 'https://hustlehub.ro',
  tagline: 'Tragi voce curat și scoți piesa gata de lansare.',
  description:
    'Studio de înregistrări și producție muzicală în București Sector 4, lângă metrou Constantin Brâncoveanu. Înregistrări vocale, beat-uri custom, mix & master, voice-over, foto/video artiști și workshop-uri 1:1. Rating 5.0★ din 58 recenzii Google.',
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
    shortDesc: 'Cabină vocală tratată acustic, microfon Lewitt LCT 540 S și inginer inclus.',
    details:
      'Tragi vocea pe Ableton 12 cu inginer de sunet lângă tine, microfon Lewitt LCT 540 S și interfață Universal Audio Apollo Twin X Heritage.',
    icon: 'mic',
    tone: 'featured',
    seoTitle: 'Înregistrări Vocale București Sector 4 (24/7) | Studio HustleHub',
    seoDescription:
      'Studio de înregistrări vocale în București Sector 4, lângă metrou Constantin Brâncoveanu: cabină tratată acustic, Lewitt LCT 540 S, Apollo Twin X Heritage și inginer de sunet inclus 24/7.',
    image: '/images/gmaps_08_vocal_booth.webp',
    summary:
      'Tragi vocea curat și fără ecou într-o cabină tratată acustic în București Sector 4, pe Intrarea Crișul Alb 17, la câteva minute de metrou Constantin Brâncoveanu. La fiecare sesiune stă lângă tine un inginer de sunet pe Ableton Live 12, iar în căști îți auzi vocea cu Auto-Tune și compresie UAD fără întârziere.',
    steps: [
      'Ne scrii pe WhatsApp ce gen tragi (Trap, Drill, Hip-Hop, Pop, Reggaeton) și alegem ora, lucrăm 24/7 cu programare.',
      'Încărcăm negativul în Ableton Live 12, setăm tonalitatea și efectele de monitorizare UAD în timp real pe Apollo Twin X.',
      'Tragem dublele principale, back-urile și ad-lib-urile în cabina vocală pe Lewitt LCT 540 S, cu ajutor pe timing și dicție.',
      'Primești demo-ul pe loc sau trecem direct la Mix & Master ca să fie gata de Spotify și YouTube.',
    ],
    included: [
      'Inginer de sunet inclus pe toată sesiunea (10+ ani experiență)',
      'Cabină vocală izolată acustic și microfon Lewitt LCT 540 S',
      'Interfață Universal Audio Apollo Twin X Heritage cu efecte în timp real',
      'Parcare gratuită, Wi-Fi și acces la zona de lounge',
    ],
    gearSlugs: ['lewitt-lct-540-s', 'apollo-twin-x-heritage', 'acustica-control-room-vocal-booth'],
    faqs: [
      {
        q: 'Cât durează o sesiune de înregistrare vocală pentru o piesă?',
        a: 'Aici depinde mult de cât de bine știi versurile și câte duble sau ad-lib-uri vrei să tragi. În mare parte ne încadrăm în 1-2 ore pentru o piesă. Putem programa și noaptea, studioul e deschis 24/7 cu programare.',
      },
      {
        q: 'Pot veni dacă nu am mai tras niciodată într-un studio?',
        a: 'Da, fără nicio problemă. Inginerul stă cu tine și îți spune exact la ce distanță să stai de microfon, unde să repeți o linie și cum să scoți cea mai bună dublă.',
      },
      {
        q: 'Dacă înregistrez la HustleHub, primesc bonus la copertă sau video?',
        a: 'Da. Prin colaborarea cu WSOD.PROD, dacă tragi piesa la noi poți fi eligibil pentru o copertă grafică gratuită și ai 25% reducere la primul video animat sau filmat.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau să rezerv o sesiune de înregistrări vocale.',
  },
  {
    number: '02',
    id: 'productie-beaturi',
    slug: 'productie-beat-uri-custom',
    title: 'Producție & Beat-uri',
    shortDesc: 'Instrumentale făcute de la zero pe vocea și stilul tău.',
    details:
      'Beat-uri originale pe Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap sau Phunk, plus muzică originală pentru aplicații și social media.',
    icon: 'music',
    tone: 'rose',
    seoTitle: 'Producție Muzicală & Beat-uri Custom București | Studio HustleHub',
    seoDescription:
      'Beat-uri originale custom (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk) și producție muzicală în București Sector 4 sau remote la Studio HustleHub.',
    image: '/images/gmaps_07_control_neon.webp',
    summary:
      'Dacă nu vrei să riști probleme de copyright pe YouTube sau Spotify cu beat-uri luate de pe net, facem instrumentalul de la zero pe timbrul și flow-ul tău. Putem lucra direct în studio cu tine lângă noi sau complet remote.',
    steps: [
      'Ne trimiți 1-2 piese de referință sau o idee trasă pe telefon și ne spui genul (Trap, Drill, Hip-Hop, Pop, Afrotrap, Reggaeton, Phunk).',
      'Construim ideea principală (melodie, tobe, 808 și structură) în Ableton Live 12 pe monitoare EVE Audio SC207.',
      'Ajustăm BPM-ul, tonalitatea și break-urile exact pe versurile și vocea ta.',
      'Primești instrumentalul final WAV plus piste separate (stems/trackout), ca să poți lansa și monetiza piesa fără griji.',
    ],
    included: [
      'Instrumental 100% original, făcut pe vocea și structura piesei tale',
      'Aranjament complet (intro, strofe, refren, bridge, outro)',
      'Fișiere WAV 24-bit și opțiune de piste separate (stems)',
      'Sesiune live în studio sau livrare remote',
    ],
    gearSlugs: ['ableton-live-12-inginer', 'eve-audio-sc207', 'casti-audio-technica-midi'],
    faqs: [
      {
        q: 'Beat-ul custom rămâne doar pentru piesa mea?',
        a: 'Da, lucrăm instrumentale făcute special pentru tine, ca să poți urca și monetiza piesa pe Spotify, Apple Music și YouTube fără bătăi de cap cu drepturile.',
      },
      {
        q: 'Ce genuri muzicale produceți la Studio HustleHub?',
        a: 'În mare parte Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap și Phunk, doar că facem și muzică originală pentru reclame, aplicații, jocuri sau clipuri de social media.',
      },
      {
        q: 'Putem face beat-ul și trage vocea în aceeași zi?',
        a: 'Da, chiar e varianta cea mai bună. Pornim de la ideea de beat în studio și tragem direct vocea peste el cât ai încă vibe-ul.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau un beat custom / producție muzicală.',
  },
  {
    number: '03',
    id: 'mix-master',
    slug: 'mix-master-bucuresti-remote',
    title: 'Mix & Master',
    shortDesc: 'Voce curată și volum competitiv pentru Spotify, Apple Music și YouTube.',
    details:
      'Mixaj și masterizare în Control Room tratat acustic pe EVE Audio SC207. Lucrăm atât pentru piesele trase la noi, cât și remote.',
    icon: 'sliders',
    tone: 'amber',
    seoTitle: 'Mix & Master București & Remote | Studio HustleHub',
    seoDescription:
      'Servicii de Mix & Master în București Sector 4 și Remote. Voce clară, bas controlat și volum bun pentru Spotify, Apple Music și YouTube. Ascultă exemple Înainte / După.',
    image: '/images/gmaps_06_daw_amber.webp',
    summary:
      'Luăm piesa ta și o aducem la un sunet curat și puternic, gata de Spotify, Apple Music, TikTok și YouTube. Lucrăm în Control Room tratat acustic pe monitoare EVE Audio SC207 cu procesare UAD, atât pentru ce tragi la noi, cât și 100% remote.',
    steps: [
      'Ne trimiți pistele separate (stems/trackout sau voce + negativ) pe Drive sau WeTransfer, ori lucrăm direct pe sesiunea trasă în studio.',
      'Curățăm vocea (tăieri, respirații, timing, de-essing, corecție tonală naturală sau Auto-Tune) și o așezăm corect peste instrumental.',
      'Facem mixajul creativ (compresie, spațiu, efecte pe ad-lib-uri, automatizări) și masterul la volum competitiv.',
      'Îți trimitem varianta de probă, facem ajustările pe care ni le ceri și livrăm masterul final WAV 24-bit și MP3 320 kbps.',
    ],
    included: [
      'Editare vocală, curățare respirații, aliniere timing și tuning',
      'Mixaj complet pe EVE Audio SC207 în cameră tratată acustic',
      'Master calibrat pentru Spotify, Apple Music, YouTube și club',
      'Disponibil 100% remote, din orice oraș sau din diaspora',
    ],
    gearSlugs: ['eve-audio-sc207', 'ableton-live-12-inginer', 'apollo-twin-x-heritage'],
    faqs: [
      {
        q: 'Pot asculta exemple reale Înainte și După Mix & Master?',
        a: 'Da. Pe pagina /audio poți comuta direct între Înainte și După Master pe piese reale trase la HustleHub (WHITE, PRESTO, BARCA, ARME LETALE).',
      },
      {
        q: 'Cum trimit piesa dacă sunt în alt oraș sau în străinătate?',
        a: 'Exporți pistele separate în WAV, uscate, fără efecte pe canalul de master, și ni le trimiți pe WhatsApp printr-un link de Google Drive sau WeTransfer.',
      },
      {
        q: 'Cât durează livrarea unui Mix & Master?',
        a: 'În mare parte între 24 și 72 de ore. Aici depinde mult de câte piste are piesa și câte modificări facem după prima variantă.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau o ofertă pentru Mix & Master.',
  },
  {
    number: '04',
    id: 'voice-over-podcast',
    slug: 'voice-over-podcast-bucuresti',
    title: 'Voice-Over & Podcast',
    shortDesc: 'Voce curată, fără ecou de cameră, pentru reclame, YouTube și podcast.',
    details:
      'Înregistrări audio clare pentru reclame TV/radio, spoturi online, YouTube, podcasturi, audiobook-uri și mesaje telefonice IVR.',
    icon: 'podcast',
    tone: 'violet',
    seoTitle: 'Studio Voice-Over, Reclame & Podcast București | Studio HustleHub',
    seoDescription:
      'Înregistrări audio curate pentru reclame TV/radio, spoturi online, podcasturi, YouTube, audiobook-uri și mesaje IVR în cabină tratată acustic din Sector 4, București.',
    image: '/images/gmaps_04_lounge.webp',
    summary:
      'Ai nevoie de o voce clară, fără ecou și fără zgomot de fond pentru o reclamă, un podcast, un curs online, audiobook sau centrală telefonică (IVR)? Cabina noastră izolată acustic și microfonul Lewitt LCT 540 S scot sunetul curat din prima.',
    steps: [
      'Ne trimiți textul sau scenariul și stabilim rapid ora de sesiune (24/7 cu programare).',
      'Tragem mai multe duble cu intonații diferite în cabina vocală izolată, fără zgomot de pe stradă.',
      'Curățăm pauzele și zgomotele de respirație, apoi aplicăm EQ și compresie de voce.',
      'Primești fișierele gata de folosit (WAV și MP3), aduse la volumul corect pentru TV, radio, YouTube sau Spotify.',
    ],
    included: [
      'Cabină vocală tratată acustic fără ecou sau zgomot din exterior',
      'Microfon condenser Lewitt LCT 540 S (4 dB-A self-noise)',
      'Inginer de sunet inclus, plus curățare, editare și master voce',
      'Livrare rapidă în WAV și MP3',
    ],
    gearSlugs: ['lewitt-lct-540-s', 'acustica-control-room-vocal-booth', 'apollo-twin-x-heritage'],
    faqs: [
      {
        q: 'Înregistrați și mesaje telefonice IVR sau reclame scurte de 15-30 secunde?',
        a: 'Da. Tragem rapid spoturi radio/TV, reclame pentru TikTok sau Meta Ads, intro-uri de YouTube și mesaje IVR, livrate curate și gata de urcat.',
      },
      {
        q: 'Livrați fișierele deja curățate și aduse la volum optim (LUFS)?',
        a: 'Da, îți putem da atât vocea brută, cât și varianta finală curățată și adusă la -14 LUFS (pentru YouTube, Spotify și online) sau -23 LUFS (pentru TV și radio).',
      },
      {
        q: 'Există parcare și acces ușor la studio?',
        a: 'Da, suntem pe Intrarea Crișul Alb 17, Sector 4, București, aproape de metrou Constantin Brâncoveanu, și ai parcare gratuită.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau o sesiune de Voice-Over / Podcast.',
  },
  {
    number: '05',
    id: 'video-foto-artisti',
    slug: 'video-foto-artisti-bucuresti',
    title: 'Video & Foto Artiști',
    shortDesc: 'Coperți grafice, visualizer, lyric video și clipuri de studio.',
    details:
      'Colaborare directă cu WSOD.PROD pentru videoclipuri muzicale, coperți, reels din studio și editare video.',
    icon: 'video',
    tone: 'amber',
    seoTitle: 'Videoclipuri Muzicale, Visualizer & Coperți Artiști | HustleHub × WSOD.PROD',
    seoDescription:
      'Coperți grafice, visualizer animat, lyric video și videoclipuri muzicale 4K prin parteneriatul HustleHub × WSOD.PROD. Bonus copertă gratuită și -25% reducere pentru artiștii care trag la noi.',
    image: '/images/releases/arme-letale-cover.webp',
    summary:
      'Dacă tragi piesa la noi și vrei să ai și partea vizuală rezolvată fără să cauți separat, lucrăm direct cu WSOD.PROD pentru copertă, visualizer animat, lyric video, Reels și videoclipuri 4K (vezi exemplele WHITE, BARCA, PRESTO și ARME LETALE).',
    steps: [
      'Tragi piesa la Studio HustleHub București (condiția pentru beneficiile din parteneriat).',
      'Stabilim ideea vizuală direct cu echipa WSOD.PROD: copertă de single, visualizer/lyric video sau filmare 4K.',
      'Dacă ai înregistrat la noi, poți fi eligibil pentru o copertă grafică gratuită și ai 25% reducere la primul video animat sau filmat.',
      'Primești exporturile gata de urcat pe YouTube (4K), Instagram Reels / TikTok (9:16) și Spotify Canvas.',
    ],
    included: [
      'Colaborare directă HustleHub × WSOD.PROD (wsod.cloud / @wsod.prod)',
      'Eligibilitate pentru copertă grafică gratuită (doar dacă ai tras la HustleHub)',
      '-25% reducere la primul video animat sau videoclip filmat (pentru clienții HustleHub)',
      'Formate gata de YouTube, Instagram Reels, TikTok și Spotify',
    ],
    gearSlugs: ['acustica-control-room-vocal-booth', 'ableton-live-12-inginer'],
    faqs: [
      {
        q: 'Cum primesc coperta gratuită sau reducerea de 25% la video?',
        a: 'Ambele sunt valabile doar dacă ai tras piesa la Studio HustleHub. După sesiune le scrii direct pe WhatsApp sau Instagram la @wsod.prod și le spui că vii de la HustleHub.',
      },
      {
        q: 'Ce clipuri ați făcut împreună până acum?',
        a: 'Ultimele lansări HustleHub × WSOD.PROD sunt QAZ × Billy W - WHITE (visualizer animat), TRIG - BARCA (lyric video), QAZ - PRESTO (animație și copertă) și TRIG - ARME LETALE (videoclip filmat).',
      },
      {
        q: 'Se pot filma și Reels chiar în studio?',
        a: 'Da. Control Room-ul are iluminare LED violet și caldă, așa că poți trage ușor Reels de promovare, teasere și poze direct în timpul sesiunii.',
      },
    ],
    whatsappText: 'Salut Studio HustleHub! Vreau detalii despre Video / Foto / Copertă prin parteneriatul cu WSOD.PROD.',
  },
  {
    number: '06',
    id: 'workshop-uri',
    slug: 'workshop-uri-ableton-live-12',
    title: 'Workshop-uri 1:1',
    shortDesc: 'Ședințe practice individuale pe Ableton Live 12, direct în studio.',
    details:
      'Învățare practică 1:1 pe Ableton Live 12: structură de beat, cum tragi vocea curat, lanț de mixaj și pregătire de master.',
    icon: 'users',
    tone: 'violet',
    seoTitle: 'Workshop-uri 1:1 Producție Muzicală & Ableton Live 12 București | Studio HustleHub',
    seoDescription:
      'Ședințe practice 1:1 de producție muzicală, mixaj vocal și inginerie de sunet pe Ableton Live 12 în București Sector 4, direct în Studio HustleHub.',
    image: '/images/gmaps_01_control_wide.webp',
    summary:
      'Dacă vrei să înveți concret cum faci un beat, cum tragi vocea curat acasă sau cum să o mixezi fără să pierzi luni pe tutoriale, facem ședințe 1:1 direct în Control Room pe Ableton Live 12.',
    steps: [
      'Ne spui unde ești acum (începător sau intermediar) și pe ce vrei să lucrăm: beat-uri, mixaj vocal, sound design sau master.',
      'Lucrăm 1:1 pe stația noastră Ableton Live 12 și monitoare EVE Audio SC207, sau direct pe proiectele tale aduse pe laptop ori stick.',
      'Construim pas cu pas lanțul de voce, tobe, 808 și mix, și îți explicăm clar de ce facem fiecare reglaj.',
      'Pleci acasă cu template-ul de proiect, notițe simple și ce ai de exersat pe piesele tale.',
    ],
    included: [
      'Ședințe 100% individuale 1:1 cu inginer de sunet (10+ ani experiență)',
      'Practică reală în Control Room pe Ableton Live 12 și EVE Audio SC207',
      'Feedback direct pe proiectele și piesele tale',
      'Program flexibil, inclusiv seara sau în weekend, cu programare',
    ],
    gearSlugs: ['ableton-live-12-inginer', 'eve-audio-sc207', 'casti-audio-technica-midi'],
    faqs: [
      {
        q: 'Trebuie să știu deja Ableton Live ca să vin la workshop?',
        a: 'Nu. Adaptăm ședința exact la nivelul tău, de la primii pași în Ableton Live 12 până la mixaj vocal și masterizare.',
      },
      {
        q: 'Pot aduce proiectele mele începute ca să lucrăm pe ele?',
        a: 'Da, chiar e cel mai util așa. Când lucrăm direct pe piesa ta vezi imediat diferența și rămâi cu un template pe care îl poți refolosi.',
      },
      {
        q: 'Cât durează o ședință de workshop 1:1?',
        a: 'O ședință standard are 2 ore. Aici depinde mult de ce vrei să rezolvi, putem face o singură sesiune punctuală sau mai multe ședințe.',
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
    spec: 'Conversie curată 24-bit/192 kHz și preamplificare Unison în timp real, fără latență în căști.',
    seoTitle: 'Universal Audio Apollo Twin X Heritage în Studio București | Studio HustleHub',
    seoDescription:
      'Înregistrează voce și instrumente prin Universal Audio Apollo Twin X Heritage cu preamplificare Unison și conversie 24-bit/192 kHz la Studio HustleHub București (Sector 4, Brâncoveanu).',
    image: '/images/gear/apollo-twin-x.webp?v=3',
    imageBg: 'white',
    summary:
      'Toate vocile trase la Studio HustleHub trec prin interfața Universal Audio Apollo Twin X Heritage. Are conversie AD/DA foarte curată și procesare UAD-2 DSP în timp real, adică îți auzi vocea deja curată și cu efecte în căști, fără întârziere.',
    whyItMatters: [
      'Auzi în căști Auto-Tune, compresie și EQ în timp real (latență sub 2 ms) prin preamplificatoare Unison și emulări UAD (1176, LA-2A, Neve 1073).',
      'Gamă dinamică de 127 dB D/A, adică prinde curat și părțile mai încete, și pasajele tari de trap, drill sau hip-hop fără distorsiuni.',
      'Se leagă direct cu microfonul Lewitt LCT 540 S și Ableton Live 12, astfel încât semnalul intră deja echilibrat în proiect.',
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
        a: 'Da. Datorită procesării UAD-2 DSP de pe Apollo Twin X Heritage, îți auzi în căști vocea cu Auto-Tune, EQ și compresie fără întârziere (sub 2 ms).',
      },
      {
        q: 'Care e diferența față de o interfață audio de casă?',
        a: 'Semnalul intră mult mai curat și mai plin din prima secundă, așa că la mixaj nu trebuie să forțăm EQ-ul și compresia ca să salvăm vocea.',
      },
      {
        q: 'Este inclusă în prețul sesiunii la Studio HustleHub București?',
        a: 'Da, tot lanțul audio (Apollo Twin X Heritage, Lewitt LCT 540 S, Ableton Live 12 și inginerul de sunet) intră în fiecare sesiune.',
      },
    ],
  },
  {
    slug: 'lewitt-lct-540-s',
    category: 'MICROFON VOCAL',
    name: 'Lewitt LCT 540 S',
    spec: 'Microfon condenser cu zgomot propriu extrem de mic (4 dB-A), bun pe rap, trap, pop și voice-over.',
    seoTitle: 'Înregistrări Vocale cu Microfon Lewitt LCT 540 S București | Studio HustleHub',
    seoDescription:
      'Microfon condenser de studio Lewitt LCT 540 S (4 dB-A self-noise) în cabină tratată acustic la Studio HustleHub București. Voce clară pentru trap, rap, pop și voice-over.',
    image: '/images/gear/lewitt-lct-540s.webp?v=3',
    imageBg: 'white',
    summary:
      'Lewitt LCT 540 S e un microfon condenser cu diafragmă mare care are zgomotul propriu sub pragul auzului uman (4 dB-A). În cabina noastră tratată acustic prinde vocea foarte curat, fără fâșâit și fără ecou.',
    whyItMatters: [
      'Zgomot propriu de doar 4 dB-A, adică poți comprima puternic vocea pe Trap, Drill, Pop sau R&B fără să urce zgomotul de fond.',
      'Claritate bună pe medii și înalte, așa că vocea stă în față peste beat-uri cu 808 greu fără să zgârie la ureche.',
      'Are shockmount dedicat și pop-filter magnetic, ca să nu intre vibrații sau lovituri de P și B în dublă.',
    ],
    specs: [
      { label: 'Tip capsulă', value: 'Condenser extern polarizat, diafragmă mare 1 inch (25.4 mm)' },
      { label: 'Caracteristică polară', value: 'Cardioid (izolare bună a vocii)' },
      { label: 'Zgomot propriu (Self-Noise)', value: '4 dB (A), sub-zero self-noise' },
      { label: 'SPL maxim', value: '136 dB SPL (nu distorsionează pe voci tari)' },
      { label: 'Accesorii în cabină', value: 'Shockmount Lewitt + pop-filter magnetic metalic' },
    ],
    useCases: ['Înregistrări vocale Rap & Trap', 'Voce Pop & R&B', 'Voice-Over TV / Radio / Reclame', 'Podcast & Audiobook'],
    faqs: [
      {
        q: 'De ce folosește Studio HustleHub microfonul Lewitt LCT 540 S?',
        a: 'Pentru că scoate un semnal foarte curat și detaliat, practic fără zgomot de fond. Asta ne ajută mult când comprimăm vocea pentru Spotify și YouTube.',
      },
      {
        q: 'Merge Lewitt LCT 540 S și pentru voice-over sau reclame?',
        a: 'Da. Fiind foarte silențios și montat în cabină izolată acustic, merge foarte bine pe spoturi TV/radio, narare, reclame online și mesaje IVR.',
      },
      {
        q: 'Cu ce preamplificator e legat microfonul în studio?',
        a: 'Lewitt LCT 540 S intră direct în preamplificatoarele Unison ale interfeței Universal Audio Apollo Twin X Heritage.',
      },
    ],
  },
  {
    slug: 'eve-audio-sc207',
    category: 'MONITORIZARE',
    name: 'EVE Audio SC207',
    spec: 'Monitoare active de studio cu tweeter AMT, pentru mixaj și masterizare precisă.',
    seoTitle: 'Mix & Master pe Monitoare EVE Audio SC207 București | Studio HustleHub',
    seoDescription:
      'Mixaj și masterizare pe monitoare active EVE Audio SC207 cu tweeter AMT RS2 în Control Room tratat acustic la Studio HustleHub București.',
    image: '/images/gear/eve-sc207.webp?v=3',
    imageBg: 'white',
    summary:
      'Pe EVE Audio SC207 auzim exact ce se întâmplă în piesă, fără să ne păcălească boxele. Tweeter-ul AMT RS2 și woofer-ul SilverCone de 6.5 inch ne ajută să facem mixul așa încât să sune curat și pe telefon, și în mașină, și pe boxe mari.',
    whyItMatters: [
      'Tweeter AMT RS2 rapid, pe care auzi imediat sibilanța, tranzienții și micile imperfecțiuni din voce sau tobe.',
      'Woofer SilverCone 6.5" cu 150W amplificare, adică control curat pe 808, sub-bass și kick pentru trap, drill și hip-hop.',
      'DSP calibrat pe acustica camerei noastre de control, ca să nu ai surprize când urci piesa pe Spotify, Apple Music și YouTube.',
    ],
    specs: [
      { label: 'Configurație', value: 'Monitor activ de studio pe 2 căi (bi-amplificat)' },
      { label: 'Woofer / Tweeter', value: '6.5" SilverCone + Tweeter AMT RS2' },
      { label: 'Răspuns în frecvență', value: '44 Hz - 21 kHz (-3 dB)' },
      { label: 'Putere amplificare', value: '150 W total per monitor (100 W LF + 50 W HF)' },
      { label: 'Nivel maxim', value: '106 dB SPL @ 1m' },
    ],
    useCases: ['Mixaj Trap, Drill, Hip-Hop, Pop', 'Masterizare pentru Spotify & Apple Music', 'Producție & sound design de 808', 'Ascultare critică cu artistul în studio'],
    faqs: [
      {
        q: 'De ce contează monitoarele de studio pentru piesa mea?',
        a: 'Boxele normale de acasă umflă basul și ascund greșelile din voce. Pe EVE Audio SC207 într-o cameră tratată acustic auzim echilibrul real, ca piesa să sune bine oriunde o pui.',
      },
      {
        q: 'Pot asculta comparația Înainte și După Master la voi?',
        a: 'Da, pe pagina /audio ai piese reale HustleHub Music (WHITE, PRESTO, BARCA, ARME LETALE) mixate și masterizate pe acest sistem.',
      },
      {
        q: 'Faceți și mix & master remote pe acest setup?',
        a: 'Da. Ne trimiți pistele separate online și lucrăm mixul și masterul în Control Room pe EVE Audio SC207, cu revizii incluse.',
      },
    ],
  },
  {
    slug: 'casti-audio-technica-midi',
    category: 'CĂȘTI & CONTROL',
    name: 'Audio-Technica + Clapă MIDI',
    spec: 'Căști închise fără scurgeri de sunet în cabină și clapă MIDI pentru producție pe loc.',
    seoTitle: 'Căști Studio Audio-Technica & Controler MIDI București | Studio HustleHub',
    seoDescription:
      'Căști închise Audio-Technica fără bleed în cabina vocală și controler MIDI pentru producție beat-uri custom la Studio HustleHub București.',
    image: '/images/gmaps_06_daw_amber.webp',
    imageBg: 'dark',
    summary:
      'În cabină folosim căști închise Audio-Technica ca să nu scape negativul în microfonul Lewitt LCT 540 S. În Control Room avem clapă MIDI legată la Ableton Live 12, ca să putem schița rapid melodii, acorduri și beat-uri direct cu tine.',
    whyItMatters: [
      'Căștile închise izolează bine negativul, adică nu intră metronomul sau beat-ul pe pista de voce.',
      'Stau comod pe urechi și la sesiuni mai lungi de tras voce sau voice-over.',
      'Clapa MIDI merge direct în Ableton Live 12, ca să putem construi rapid instrumentale pe Trap, Drill, Pop, Reggaeton sau Afrotrap.',
    ],
    specs: [
      { label: 'Monitorizare cabină', value: 'Căști studio închise Audio-Technica (zero bleed)' },
      { label: 'Control producție', value: 'Clapă / controler MIDI integrat cu Ableton Live 12' },
      { label: 'Rute separate', value: 'Mix separat de căști pentru artist față de monitoarele din Control Room' },
      { label: 'Aplicație', value: 'Tracking vocal curat, producție beat-uri custom, aranjament live' },
    ],
    useCases: ['Înregistrări vocale curate fără bleed', 'Beat-uri custom de la zero în studio', 'Sesiuni de songwriting & compoziție', 'Voice-over & podcast'],
    faqs: [
      {
        q: 'De ce contează căștile închise când tragi vocea?',
        a: 'Un microfon sensibil ca Lewitt LCT 540 S ar prinde sunetul din căști deschise. Căștile închise Audio-Technica țin negativul în interior, ca vocea să rămână curată la mix.',
      },
      {
        q: 'Putem compune un beat original pe loc în studio?',
        a: 'Da. Cu clapa MIDI, librăriile noastre și Ableton Live 12 putem porni un beat de la zero direct pe vocea și flow-ul tău.',
      },
      {
        q: 'Trebuie să vin cu căștile mele?',
        a: 'Nu, avem deja tot ce trebuie în studio, nu e nevoie să cari echipament după tine.',
      },
    ],
  },
  {
    slug: 'ableton-live-12-inginer',
    category: 'DAW & PRODUCȚIE',
    name: 'Ableton Live 12 + Inginer Dedicat',
    spec: 'La fiecare sesiune lucrează cu tine un inginer de sunet pe Ableton Live 12, cu plugin-uri UAD și suită completă de mix.',
    seoTitle: 'Sesiuni Ableton Live 12 cu Inginer de Sunet București | Studio HustleHub',
    seoDescription:
      'Înregistrări vocale, producție muzicală și workshop-uri 1:1 pe Ableton Live 12 cu inginer de sunet inclus la Studio HustleHub București.',
    image: '/images/gear/ableton-live-12.webp?v=3',
    imageBg: 'white',
    summary:
      'Nu trebuie să știi tehnică audio ca să iasă piesa bine. La fiecare sesiune ai alături un inginer cu peste 10 ani de experiență care lucrează pe Ableton Live 12 Suite cu plugin-uri UAD, FabFilter, Waves, Soundtoys și Auto-Tune.',
    whyItMatters: [
      'Lucrăm repede în Ableton Live 12, nu stai să aștepți după setări. Dublele, ad-lib-urile și comping-ul se fac pe loc.',
      'Inginerul stă cu tine pe toată durata sesiunii și te ajută pe dicție, timing, nivel și energie.',
      'Facem și workshop-uri 1:1 direct în studio dacă vrei să înveți Ableton Live 12, beat-making sau mixaj vocal.',
    ],
    specs: [
      { label: 'DAW principal', value: 'Ableton Live 12 Suite' },
      { label: 'Personal inclus', value: 'Inginer de sunet inclus (10+ ani experiență)' },
      { label: 'Procesare', value: 'Plugin-uri UAD Realtime + suită completă mix & master' },
      { label: 'Livrabile', value: 'Export WAV 24-bit, MP3 320 kbps, trackout / stems la cerere' },
      { label: 'Program', value: 'Disponibil 24/7 cu programare' },
    ],
    useCases: ['Sesiuni complete înregistrare + mix/master', 'Producție beat-uri custom', 'Workshop-uri 1:1 Ableton Live 12', 'Editare vocală & comping rapid'],
    faqs: [
      {
        q: 'Inginerul de sunet este inclus în prețul sesiunii?',
        a: 'Da. La Studio HustleHub toate sesiunile se fac cu inginer de sunet inclus, nu închiriem camera goală fără operator.',
      },
      {
        q: 'Dacă am negativul făcut în FL Studio sau Logic, putem lucra?',
        a: 'Sigur. Adu negativul în WAV sau MP3 (sau pistele separate) pe stick, Drive sau WhatsApp și îl băgăm imediat în Ableton Live 12.',
      },
      {
        q: 'Faceți și meditații sau workshop-uri 1:1 pe Ableton Live 12?',
        a: 'Da, facem ședințe 1:1 în studio unde lucrăm practic pe beat-uri, tras voce și lanț de mixaj.',
      },
    ],
  },
  {
    slug: 'acustica-control-room-vocal-booth',
    category: 'ACUSTICĂ',
    name: 'Control Room & Cabină Vocală Tratate',
    spec: 'Control Room și cabină vocală separate, tratate cu panouri din lemn, burete acustic și bass traps, plus zonă de lounge.',
    seoTitle: 'Cabină Vocală & Control Room Tratate Acustic București Sector 4 | Studio HustleHub',
    seoDescription:
      'Studio de înregistrări tratat acustic în București Sector 4 (Intrarea Crișul Alb 17, lângă metrou Constantin Brâncoveanu): Control Room, cabină vocală izolată și lounge.',
    image: '/images/gmaps_08_vocal_booth.webp',
    imageBg: 'dark',
    summary:
      'Oricât de bun ar fi microfonul, dacă tragi într-o cameră cu ecou se aude imediat. Pe Intrarea Crișul Alb 17 din Sector 4 (lângă metrou Constantin Brâncoveanu) avem Control Room și cabină vocală separate, tratate cu panouri din lemn, burete piramidal și bass traps, plus zonă de lounge.',
    whyItMatters: [
      'Cabină vocală izolată cu geam dublu spre Control Room, fără ecou de cameră și fără zgomot de afară, dar te vezi direct cu inginerul.',
      'Control Room tratat acustic cu panouri absorbante și iluminare LED/caldă, ca să auzim corect mixul și să ai un vibe bun în sesiune.',
      'Ajungi ușor: ești lângă metrou Constantin Brâncoveanu, ai parcare gratuită, Wi-Fi și program 24/7 cu programare.',
    ],
    specs: [
      { label: 'Zone studio', value: 'Control Room A + Cabină Vocală (Vocal Booth) + Artist Lounge' },
      { label: 'Tratament acustic', value: 'Panouri absorbante cu ramă din lemn, burete acustic, bass traps' },
      { label: 'Adresă', value: 'Intrarea Crișul Alb 17, Sector 4, București (Metrou Brâncoveanu)' },
      { label: 'Facilități', value: 'Parcare gratuită, Wi-Fi gratuit, plată card/cash, program 24/7' },
      { label: 'Evaluare clienți', value: '5.0★ din 58 recenzii reale pe Google Maps' },
    ],
    useCases: ['Înregistrări vocale fără ecou', 'Mix & Master precis', 'Voice-over curat pentru media', 'Filmări Reels & sesiuni foto în studio'],
    faqs: [
      {
        q: 'Pot vedea cum arată studioul înainte să fac programare?',
        a: 'Da. Poți intra chiar din browser în Turul Virtual 360° (/tur-360) sau în galeria cu poze reale (/tur-virtual).',
      },
      {
        q: 'Unde este studioul și am unde parca?',
        a: 'Suntem pe Intrarea Crișul Alb 17, Sector 4, București, la câteva minute de metrou Constantin Brâncoveanu, și ai parcare gratuită.',
      },
      {
        q: 'Pot veni cu un prieten sau cu un videograf la sesiune?',
        a: 'Da, avem zonă de lounge cu canapea și fotolii, iar luminile LED din cameră merg foarte bine dacă vrei să tragi Reels sau teasere.',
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
      { from: 'studio', text: 'Da, facem! Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk, plus muzică originală pentru aplicații sau social media.', time: '16:04' },
      { from: 'studio', img: '/images/gmaps_06_daw_amber.webp', imgAlt: 'Stație producție Ableton 12', imgBadge: 'STUDIO BUCUREȘTI', text: 'Ne trimiți 1-2 piese de referință sau o idee trasă pe telefon, iar producătorul nostru construiește instrumentalul exact pe vocea ta.', time: '16:05' },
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
      { from: 'studio', text: 'Sigur! Înregistrăm voice-over pentru reclame TV/radio, YouTube, podcasturi, audiobook-uri și mesaje telefonice (IVR).', time: '11:30' },
      { from: 'studio', img: '/images/gmaps_08_vocal_booth.webp', imgAlt: 'Cabină vocală izolată acustic', imgBadge: 'STUDIO BUCUREȘTI', text: 'Cabina e izolată complet (fără ecou sau zgomot de fond), iar cu Lewitt LCT 540 S vocea iese curată din prima.', time: '11:31' },
      { from: 'client', text: 'Îmi și curățați audio-ul la final?', time: '11:31' },
      { from: 'studio', text: 'Da, îți livrăm fișierul WAV/MP3 curățat, egalizat și gata de urcat pe platforme sau trimis la montaj.', time: '11:32' },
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
      { from: 'studio', img: '/images/releases/white-cover.webp', imgAlt: 'WHITE visualizer', videoId: 'white', imgBadge: 'Redă video ▶', text: '🎁 Bonus: dacă înregistrezi la HustleHub, poți fi eligibil pentru o copertă (cover image) GRATUITĂ de la WSOD.PROD, doar le scrii și întrebi!', time: '20:11' },
      { from: 'studio', img: '/images/releases/arme-letale-cover.webp', imgAlt: 'ARME LETALE videoclip', videoId: 'arme-letale', imgBadge: 'Redă video ▶', text: '🎬 În plus, ai -25% reducere la primul tău video animat (visualizer / lyric video) sau videoclip filmat dacă vii din partea HustleHub.', time: '20:11' },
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
    a: 'Suntem pe Intrarea Crișul Alb 17, Sector 4, București (040726), la câteva minute de mers pe jos de metrou Constantin Brâncoveanu. Ai parcare gratuită la locație și pe stradă.',
  },
  {
    q: 'Ce program aveți și cum rezerv o sesiune?',
    a: 'Lucrăm 24/7 cu programare. Ne scrii direct pe WhatsApp sau ne suni la 0790 758 134, ori ne dai mesaj pe Instagram @hustlehubmusic.ro și stabilim ora.',
  },
  {
    q: 'Sesiunile includ inginer de sunet?',
    a: 'Da. La fiecare sesiune stă cu tine un inginer de sunet pe Ableton Live 12, ca tu să te concentrezi doar pe tras vocea.',
  },
  {
    q: 'Faceți și mix & master remote?',
    a: 'Da, lucrăm și remote cu artiști din alte orașe sau din străinătate. Ne trimiți pistele separate (stems) pe Drive sau WeTransfer și îți livrăm mixul și masterul gata de Spotify, Apple Music și YouTube.',
  },
  {
    q: 'Pot închiria studioul pentru repetiții de trupă?',
    a: 'Nu. Studio HustleHub este doar pentru înregistrări vocale, producție muzicală, mix & master, voice-over și workshop-uri 1:1, mereu cu inginer de sunet inclus.',
  },
  {
    q: 'Mă puteți ajuta și cu beat-uri custom sau videoclip și poze?',
    a: 'Da. Facem instrumentale custom (Trap, Drill, Hip-Hop, Pop, Reggaeton, Afrotrap, Phunk), iar pe partea de coperți, visualizer și videoclipuri lucrăm direct cu WSOD.PROD.',
  },
];
