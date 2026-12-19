import rawDict from '../i18n/dict.json';

export type SupportedLang = 'ro' | 'en' | 'fr' | 'es' | 'ru';

const SUPPORTED: readonly SupportedLang[] = ['ro', 'en', 'fr', 'es', 'ru'];
const STORAGE_KEY = 'hh_lang';
const COOKIE_KEY = 'hh_lang';

const LANG_CODE: Record<SupportedLang, string> = {
  ro: 'RO',
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  ru: 'RU',
};

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'SVG',
  'CODE',
  'PRE',
  'CANVAS',
  'IFRAME',
]);

const TRANSLATABLE_ATTRS = [
  'placeholder',
  'aria-label',
  'title',
  'data-info-tip',
  'data-info-tip-tag',
  'data-after-sub',
  'data-before-sub',
] as const;

const SKIP_TEXT_RE =
  /^[\s\d.,:+/%€$£\-–—()[\]•·→←↗▾▴›✦★✓×@#!?&|]+$|^(https?:\/\/|www\.|mailto:|tel:|@)/i;

const BRAND_ONLY_RE =
  /^(HUSTLEHUB|STUDIO HUSTLEHUB(\/\/)?|WSOD(\.PROD)?|wsod\.cloud|Spotify|YouTube|Instagram|TikTok|Facebook|Apple Music|Ableton Live 12.*|Universal Audio.*|Apollo Twin X.*|Lewitt LCT 540 S|EVE Audio SC207|Audio-Technica.*|RO|EN|FR|ES|RU|24\/7|QAZ|TRIG|Billy W|WHITE|BARCA|PRESTO|ARME LETALE|Trap|Drill|Hip-Hop|Pop|Reggaeton|Afrotrap|Phunk|R&B|Boom Bap|Melodic Rap|Dance-Pop|House|Podcast|Acoustic|Dubbing|Voice-Over|ART & SOUND CREATION SRL)$/i;

type ForeignLang = Exclude<SupportedLang, 'ro'>;
type DictMap = Record<string, Partial<Record<ForeignLang, string>>>;

// Curated studio-specific phrases so UI buttons, headers & technical labels read naturally
const CURATED_OVERRIDES: DictMap = {
  'BRÂNCOVEANU · INTRAREA CRIȘUL ALB 17': {
    en: 'BRÂNCOVEANU · INTRAREA CRIȘUL ALB 17',
    fr: 'BRÂNCOVEANU · INTRAREA CRIȘUL ALB 17',
    es: 'BRÂNCOVEANU · INTRAREA CRIȘUL ALB 17',
    ru: 'БРЫНКОВЯНУ · INTRAREA CRIȘUL ALB 17',
  },
  'Sunetul care definește hitul tău.': {
    en: 'The sound that defines your hit.',
    fr: 'Le son qui définit votre hit.',
    es: 'El sonido que define tu éxito.',
    ru: 'Звук, который определяет ваш хит.',
  },
  'Include shockmount dedicat și pop-filter magnetic pentru zero plozive (P/B) și zero vibrații.': {
    en: 'Includes dedicated shockmount and magnetic pop filter for zero plosives (P/B) and zero vibrations.',
    fr: 'Inclut une suspension antichoc dédiée et un filtre anti-pop magnétique pour zéro plosives (P/B) et zéro vibration.',
    es: 'Incluye soporte antivibración dedicado y filtro antipop magnético para cero oclusivas (P/B) y cero vibraciones.',
    ru: 'Включает фирменный виброподвес и магнитный поп-фильтр — без взрывных согласных (П/Б) и вибраций.',
  },
  'Da, putem livra atât vocea brută, cât și varianta finală curățată, editată și masterizată la −14 LUFS (online/YouTube/Spotify) sau −23 LUFS (TV/radio).': {
    en: 'Yes, we can deliver both the raw vocal and the final cleaned, edited and mastered version at −14 LUFS (online/YouTube/Spotify) or −23 LUFS (TV/radio).',
    fr: 'Oui, nous pouvons livrer la voix brute ainsi que la version finale nettoyée, éditée et masterisée à −14 LUFS (en ligne/YouTube/Spotify) ou −23 LUFS (TV/radio).',
    es: 'Sí, podemos entregar tanto la voz en bruto como la versión final limpia, editada y masterizada a −14 LUFS (online/YouTube/Spotify) o −23 LUFS (TV/radio).',
    ru: 'Да, мы можем выдать как сырой вокал, так и финальную очищенную и отмастеренную версию на уровне −14 LUFS (онлайн/YouTube/Spotify) или −23 LUFS (ТВ/радио).',
  },
  '01. STUDIO': { en: '01. STUDIO', fr: '01. STUDIO', es: '01. ESTUDIO', ru: '01. СТУДИЯ' },
  '02. SERVICII': { en: '02. SERVICES', fr: '02. SERVICES', es: '02. SERVICIOS', ru: '02. УСЛУГИ' },
  '03. AUDIO': { en: '03. AUDIO', fr: '03. AUDIO', es: '03. AUDIO', ru: '03. АУДИО' },
  '04. CONTACT': { en: '04. CONTACT', fr: '04. CONTACT', es: '04. CONTACTO', ru: '04. КОНТАКТЫ' },
  'REZERVĂ SESIUNE': { en: 'BOOK SESSION', fr: 'RÉSERVER', es: 'RESERVAR SESIÓN', ru: 'ЗАБРОНИРОВАТЬ' },
  'Rezervă sesiune': { en: 'Book a session', fr: 'Réserver une session', es: 'Reservar sesión', ru: 'Забронировать сессию' },
  'CABINĂ VOCALĂ': { en: 'VOCAL BOOTH', fr: 'CABINE VOCALE', es: 'CABINA VOCAL', ru: 'ВОКАЛЬНАЯ КАБИНА' },
  'TRATAMENT ACUSTIC': { en: 'ACOUSTIC TREATMENT', fr: 'TRAITEMENT ACOUSTIQUE', es: 'TRATAMIENTO ACÚSTICO', ru: 'АКУСТИЧЕСКАЯ ОТДЕЛКА' },
  'ECHIPAMENTE //': { en: 'EQUIPMENT //', fr: 'ÉQUIPEMENT //', es: 'EQUIPAMIENTO //', ru: 'ОБОРУДОВАНИЕ //' },
  'TUR 360°': { en: '360° TOUR', fr: 'VISITE 360°', es: 'TOUR 360°', ru: '360° ТУР' },
  'Înainte': { en: 'Before', fr: 'Avant', es: 'Antes', ru: 'До' },
  'După Master': { en: 'After Master', fr: 'Après Master', es: 'Tras Master', ru: 'После мастера' },
  'Înainte · Voce Brută (fără Mix & Master)': {
    en: 'Before · Raw Vocal (Unmixed)',
    fr: 'Avant · Voix Brute (Sans Mix & Master)',
    es: 'Antes · Voz Cruda (Sin Mix & Master)',
    ru: 'До · Сырой вокал (без сведения)',
  },
  'După · Master Final (2026)': {
    en: 'After · Final Master (2026)',
    fr: 'Après · Master Final (2026)',
    es: 'Tras · Master Final (2026)',
    ru: 'После · Финальный мастер (2026)',
  },
  'Vezi demo': { en: 'See demo', fr: 'Voir la démo', es: 'Ver demo', ru: 'Смотреть демо' },
  'Cookie-uri & confidențialitate': {
    en: 'Cookies & privacy',
    fr: 'Cookies & confidentialité',
    es: 'Cookies y privacidad',
    ru: 'Cookies и конфиденциальность',
  },
  'Folosim cookie-uri strict necesare pentru funcționarea site-ului (limba selectată și alegerea privind cookie-urile). Harta Google Maps, videoclipurile YouTube și statisticile anonime (inclusiv Microsoft Clarity) se încarcă doar dacă accepți.': {
    en: 'We use strictly necessary cookies to run the site (selected language and cookie choice). Google Maps, YouTube videos and anonymous statistics (including Microsoft Clarity) load only if you accept.',
    fr: 'Nous utilisons des cookies strictement nécessaires au fonctionnement du site (langue choisie et choix des cookies). Google Maps, les vidéos YouTube et les statistiques anonymes (y compris Microsoft Clarity) ne se chargent que si vous acceptez.',
    es: 'Usamos cookies estrictamente necesarias para el funcionamiento del sitio (idioma seleccionado y elección de cookies). Google Maps, los vídeos de YouTube y las estadísticas anónimas (incluido Microsoft Clarity) solo se cargan si aceptas.',
    ru: 'Мы используем строго необходимые cookie для работы сайта (выбранный язык и выбор cookie). Google Maps, видео YouTube и анонимная статистика (включая Microsoft Clarity) загружаются только при вашем согласии.',
  },
  'Politica de cookie-uri': {
    en: 'Cookie Policy',
    fr: 'Politique de cookies',
    es: 'Política de cookies',
    ru: 'Политика cookies',
  },
  'Setări cookie-uri': {
    en: 'Cookie settings',
    fr: 'Paramètres des cookies',
    es: 'Configuración de cookies',
    ru: 'Настройки cookies',
  },
  'Doar esențiale': {
    en: 'Essential only',
    fr: 'Essentiels uniquement',
    es: 'Solo esenciales',
    ru: 'Только необходимые',
  },
  'Acceptă toate': {
    en: 'Accept all',
    fr: 'Tout accepter',
    es: 'Aceptar todo',
    ru: 'Принять все',
  },
  'Harta Google Maps se încarcă doar cu acordul tău pentru conținut extern.': {
    en: 'The Google Maps map loads only with your consent to external content.',
    fr: 'La carte Google Maps ne se charge qu\'avec votre consentement au contenu externe.',
    es: 'El mapa de Google Maps solo se carga con tu consentimiento para contenido externo.',
    ru: 'Карта Google Maps загружается только с вашего согласия на внешний контент.',
  },
  'Acceptă și încarcă harta Google Maps': {
    en: 'Accept & load Google Maps',
    fr: 'Accepter et charger Google Maps',
    es: 'Aceptar y cargar Google Maps',
    ru: 'Принять и загрузить Google Maps',
  },
  'Videoclipurile YouTube se încarcă doar cu acordul tău pentru conținut extern.': {
    en: 'YouTube videos load only with your consent to external content.',
    fr: 'Les vidéos YouTube ne se chargent qu\'avec votre consentement au contenu externe.',
    es: 'Los vídeos de YouTube solo se cargan con tu consentimiento para contenido externo.',
    ru: 'Видео YouTube загружаются только с вашего согласия на внешний контент.',
  },
  'Acceptă și redă videoclipul': {
    en: 'Accept & play video',
    fr: 'Accepter et lire la vidéo',
    es: 'Aceptar y reproducir el vídeo',
    ru: 'Принять и воспроизвести видео',
  },
  'Scrie-ne în câteva rânduri': {
    en: 'Write to us in a few lines',
    fr: 'Écrivez-nous en quelques lignes',
    es: 'Escríbenos en unas líneas',
    ru: 'Напишите нам в двух словах',
  },
  'Trimite cererea': {
    en: 'Send request',
    fr: 'Envoyer la demande',
    es: 'Enviar solicitud',
    ru: 'Отправить заявку',
  },
  'Ce te interesează?': {
    en: 'What are you interested in?',
    fr: 'Que recherchez-vous ?',
    es: '¿Qué te interesa?',
    ru: 'Что вас интересует?',
  },
  'Nume / brand *': {
    en: 'Name / brand *',
    fr: 'Nom / marque *',
    es: 'Nombre / marca *',
    ru: 'Имя / бренд *',
  },
  'Telefon, WhatsApp sau email *': {
    en: 'Phone, WhatsApp or email *',
    fr: 'Téléphone, WhatsApp ou email *',
    es: 'Teléfono, WhatsApp o email *',
    ru: 'Телефон, WhatsApp или email *',
  },
  'Despre proiect *': {
    en: 'About the project *',
    fr: 'À propos du projet *',
    es: 'Sobre el proyecto *',
    ru: 'О проекте *',
  },
  'Numele tău sau al proiectului': {
    en: 'Your name or your project',
    fr: 'Votre nom ou votre projet',
    es: 'Tu nombre o tu proyecto',
    ru: 'Ваше имя или проект',
  },
  'Piesa, termenul dorit, ce ai nevoie...': {
    en: 'The song, your deadline, what you need...',
    fr: 'Le morceau, le délai souhaité, vos besoins...',
    es: 'La canción, el plazo deseado, qué necesitas...',
    ru: 'Трек, желаемый срок, что нужно...',
  },
  'Înregistrări vocale': { en: 'Vocal recording', fr: 'Enregistrement vocal', es: 'Grabación vocal', ru: 'Запись вокала' },
  'Producție / beat custom': { en: 'Production / custom beat', fr: 'Production / beat sur mesure', es: 'Producción / beat personalizado', ru: 'Продакшн / кастомный бит' },
  'Voice-over / Podcast': { en: 'Voice-over / Podcast', fr: 'Voice-over / Podcast', es: 'Voice-over / Pódcast', ru: 'Voice-over / Подкаст' },
  'Foto / Video artiști': { en: 'Photo / Video for artists', fr: 'Photo / Vidéo artistes', es: 'Foto / Vídeo artistas', ru: 'Фото / Видео для артистов' },
  'Altele': { en: 'Other', fr: 'Autre', es: 'Otro', ru: 'Другое' },
  'Te rugăm să completezi câmpurile obligatorii și să accepți politica de confidențialitate.': {
    en: 'Please fill in the required fields and accept the privacy policy.',
    fr: 'Veuillez remplir les champs obligatoires et accepter la politique de confidentialité.',
    es: 'Completa los campos obligatorios y acepta la política de privacidad.',
    ru: 'Заполните обязательные поля и примите политику конфиденциальности.',
  },
  'Se trimite…': { en: 'Sending…', fr: 'Envoi…', es: 'Enviando…', ru: 'Отправка…' },
  'Mulțumim! Cererea a fost trimisă. Îți răspundem în cel mai scurt timp.': {
    en: 'Thank you! Your request has been sent. We will reply as soon as possible.',
    fr: 'Merci ! Votre demande a été envoyée. Nous vous répondrons dès que possible.',
    es: '¡Gracias! Tu solicitud ha sido enviada. Te responderemos lo antes posible.',
    ru: 'Спасибо! Заявка отправлена. Ответим в ближайшее время.',
  },
  'Nu am putut trimite cererea. Încearcă din nou sau scrie-ne pe WhatsApp.': {
    en: 'We could not send your request. Try again or message us on WhatsApp.',
    fr: 'Nous n\'avons pas pu envoyer votre demande. Réessayez ou écrivez-nous sur WhatsApp.',
    es: 'No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.',
    ru: 'Не удалось отправить заявку. Попробуйте снова или напишите в WhatsApp.',
  },
  'Trimite și pe WhatsApp →': {
    en: 'Send on WhatsApp too →',
    fr: 'Envoyer aussi sur WhatsApp →',
    es: 'Enviar también por WhatsApp →',
    ru: 'Отправить также в WhatsApp →',
  },
  'CAMERĂ CONTROL · NEON': { en: 'CONTROL ROOM · NEON', fr: 'RÉGIE · NÉON', es: 'SALA DE CONTROL · NEÓN', ru: 'АППАРАТНАЯ · НЕОН' },
  'ILUMINARE HIBRIDĂ': { en: 'HYBRID LIGHTING', fr: 'ÉCLAIRAGE HYBRIDE', es: 'ILUMINACIÓN HÍBRIDA', ru: 'ГИБРИДНЫЙ СВЕТ' },
  'STAȚIE MIX & MASTER': { en: 'MIX & MASTER DESK', fr: 'POSTE MIX & MASTER', es: 'ESTACIÓN MIX & MASTER', ru: 'СТАНЦИЯ СВЕДЕНИЯ' },
  'LOUNGE ARTIȘTI': { en: 'ARTIST LOUNGE', fr: 'SALON ARTISTES', es: 'LOUNGE ARTISTAS', ru: 'ЗОНА ОТДЫХА' },
  'VEDERE DE ANSAMBLU': { en: 'STUDIO OVERVIEW', fr: 'VUE D’ENSEMBLE', es: 'VISTA GENERAL', ru: 'ОБЩИЙ ВИД' },
  'ROTEȘTE 360° →': { en: 'ROTATE 360° →', fr: 'PIVOTER 360° →', es: 'ROTAR 360° →', ru: 'ВРАЩАТЬ 360° →' },
  'Deschide Tur 360°': { en: 'Open 360° Tour', fr: 'Ouvrir Visite 360°', es: 'Abrir Tour 360°', ru: 'Открыть 360° тур' },
  'Tur poze reale (6 stații) →': {
    en: 'Real Photos Tour (6 stops) →',
    fr: 'Visite Photos Réelles (6 étapes) →',
    es: 'Tour Fotos Reales (6 paradas) →',
    ru: 'Фототур (6 точек) →',
  },
  'Rezervă sesiune pe WhatsApp →': {
    en: 'Book session on WhatsApp →',
    fr: 'Réserver sur WhatsApp →',
    es: 'Reservar por WhatsApp →',
    ru: 'Забронировать в WhatsApp →',
  },
  'Deschide în Maps ↗': { en: 'Open in Maps ↗', fr: 'Ouvrir dans Maps ↗', es: 'Abrir en Maps ↗', ru: 'Открыть в Картах ↗' },
  '← Înapoi la site': { en: '← Back to site', fr: '← Retour au site', es: '← Volver al sitio', ru: '← Назад на сайт' },
  '← Acasă': { en: '← Home', fr: '← Accueil', es: '← Inicio', ru: '← Главная' },
};

const dict: DictMap = { ...(rawDict as DictMap), ...CURATED_OVERRIDES };

function isSupportedLang(v: string | null | undefined): v is SupportedLang {
  return !!v && (SUPPORTED as readonly string[]).includes(v);
}

function readCookie(name: string): string | null {
  try {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : null;
  } catch {
    return null;
  }
}

function writeCookie(name: string, val: string) {
  try {
    document.cookie = `${name}=${encodeURIComponent(val)}; path=/; max-age=${365 * 86400}; samesite=lax`;
  } catch {
    // ignore
  }
}

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (
      curr.getAttribute('data-i18n-managed') === 'true' ||
      curr.getAttribute('data-no-translate') === 'true' ||
      curr.getAttribute('translate') === 'no'
    ) {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

function loadSessionCache(lang: ForeignLang): Record<string, string> {
  try {
    const raw = window.sessionStorage.getItem(`hh_tr_v1_${lang}`);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveSessionCache(lang: ForeignLang, map: Record<string, string>) {
  try {
    const keys = Object.keys(map);
    if (keys.length > 1500) {
      const trimmed: Record<string, string> = {};
      for (const k of keys.slice(-1200)) trimmed[k] = map[k];
      window.sessionStorage.setItem(`hh_tr_v1_${lang}`, JSON.stringify(trimmed));
    } else {
      window.sessionStorage.setItem(`hh_tr_v1_${lang}`, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
}

function lookupStatic(key: string, lang: ForeignLang): string | undefined {
  return CURATED_OVERRIDES[key]?.[lang] || dict[key]?.[lang];
}

export function initI18n() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const originals = new WeakMap<Text, string>();
  const attrOriginals = new WeakMap<Element, Record<string, string>>();
  const originalTitle = document.title;
  let currentLang: SupportedLang = 'ro';
  let runId = 0;
  let mutatingDom = false;

  // Resolve initial language from ?lang=, localStorage, or cookie
  try {
    const qp = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    const ls = window.localStorage.getItem(STORAGE_KEY)?.toLowerCase();
    const ck = readCookie(COOKIE_KEY)?.toLowerCase();
    if (isSupportedLang(qp)) currentLang = qp;
    else if (isSupportedLang(ls)) currentLang = ls;
    else if (isSupportedLang(ck)) currentLang = ck;
  } catch {
    currentLang = 'ro';
  }

  function syncSwitcherUI(lang: SupportedLang) {
    document.documentElement.lang = lang;
    document.querySelectorAll<HTMLElement>('[data-hh-lang-root]').forEach((root) => {
      const codeEl = root.querySelector<HTMLElement>('[data-hh-lang-code]');
      if (codeEl) codeEl.textContent = LANG_CODE[lang];
      root.querySelectorAll<HTMLElement>('[data-hh-lang-opt]').forEach((opt) => {
        const active = opt.getAttribute('data-hh-lang-opt') === lang;
        opt.setAttribute('data-active', active ? 'true' : 'false');
        opt.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    });
  }

  async function translateDom(targetLang: SupportedLang) {
    const myRun = ++runId;
    syncSwitcherUI(targetLang);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes: Array<{ node: Text; orig: string; core: string; lead: string; trail: string }> = [];

    let cur = walker.nextNode();
    while (cur) {
      const tn = cur as Text;
      const parent = tn.parentElement;
      if (parent && !shouldSkipElement(parent)) {
        let orig = originals.get(tn);
        if (orig === undefined) {
          orig = tn.nodeValue || '';
          originals.set(tn, orig);
        }
        const m = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
        const lead = m?.[1] || '';
        const core = m?.[2] || '';
        const trail = m?.[3] || '';
        const norm = core.replace(/\s+/g, ' ').trim();
        if (norm.length >= 2 && !SKIP_TEXT_RE.test(norm) && !BRAND_ONLY_RE.test(norm)) {
          nodes.push({ node: tn, orig, core: norm, lead, trail });
        }
      }
      cur = walker.nextNode();
    }

    const attrs: Array<{ el: Element; attr: string; orig: string; core: string }> = [];
    const attrSelector = TRANSLATABLE_ATTRS.map((a) => `[${a}]`).join(',');
    document.body.querySelectorAll(attrSelector).forEach((el) => {
      if (shouldSkipElement(el)) return;
      let saved = attrOriginals.get(el);
      if (!saved) {
        saved = {};
        attrOriginals.set(el, saved);
      }
      for (const attr of TRANSLATABLE_ATTRS) {
        const val = el.getAttribute(attr);
        if (!val && saved[attr] === undefined) continue;
        if (saved[attr] === undefined) saved[attr] = val || '';
        const origVal = saved[attr];
        const norm = origVal.replace(/\s+/g, ' ').trim();
        if (norm.length >= 2 && !SKIP_TEXT_RE.test(norm) && !BRAND_ONLY_RE.test(norm)) {
          attrs.push({ el, attr, orig: origVal, core: norm });
        }
      }
    });

    if (myRun !== runId) return;

    if (targetLang === 'ro') {
      mutatingDom = true;
      try {
        document.title = originalTitle;
        for (const n of nodes) {
          if (n.node.isConnected && n.node.nodeValue !== n.orig) {
            n.node.nodeValue = n.orig;
          }
        }
        for (const a of attrs) {
          if (a.el.isConnected && a.el.getAttribute(a.attr) !== a.orig) {
            a.el.setAttribute(a.attr, a.orig);
          }
        }
      } finally {
        mutatingDom = false;
      }
      return;
    }

    const sessionCache = loadSessionCache(targetLang);
    const uncachedNodes = new Map<string, typeof nodes>();
    const uncachedAttrs = new Map<string, typeof attrs>();

    mutatingDom = true;
    try {
      const titleNorm = originalTitle.replace(/\s+/g, ' ').trim();
      const titleHit = lookupStatic(titleNorm, targetLang) || sessionCache[titleNorm];
      if (titleHit) document.title = titleHit;

      for (const n of nodes) {
        const hit = lookupStatic(n.core, targetLang) || sessionCache[n.core];
        if (hit) {
          const next = `${n.lead}${hit}${n.trail}`;
          if (n.node.nodeValue !== next) n.node.nodeValue = next;
        } else {
          const arr = uncachedNodes.get(n.core) || [];
          arr.push(n);
          uncachedNodes.set(n.core, arr);
        }
      }

      for (const a of attrs) {
        const hit = lookupStatic(a.core, targetLang) || sessionCache[a.core];
        if (hit) {
          if (a.el.getAttribute(a.attr) !== hit) a.el.setAttribute(a.attr, hit);
        } else {
          const arr = uncachedAttrs.get(a.core) || [];
          arr.push(a);
          uncachedAttrs.set(a.core, arr);
        }
      }
    } finally {
      mutatingDom = false;
    }

    const missingKeys = Array.from(new Set([...uncachedNodes.keys(), ...uncachedAttrs.keys()]));
    const titleNorm = originalTitle.replace(/\s+/g, ' ').trim();
    if (
      titleNorm &&
      !lookupStatic(titleNorm, targetLang) &&
      !sessionCache[titleNorm] &&
      !missingKeys.includes(titleNorm)
    ) {
      missingKeys.push(titleNorm);
    }

    if (missingKeys.length === 0) return;

    // Fallback to /api/translate for any dynamic/unseen text
    try {
      for (let i = 0; i < missingKeys.length; i += 60) {
        if (myRun !== runId) return;
        const chunk = missingKeys.slice(i, i + 60);
        const res = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ target: targetLang, texts: chunk }),
        });
        if (!res.ok) continue;
        const data = (await res.json()) as { translations?: string[] };
        const trs = data?.translations || [];
        if (myRun !== runId) return;

        mutatingDom = true;
        try {
          for (let j = 0; j < chunk.length; j++) {
            const key = chunk[j];
            const val = trs[j];
            if (!val) continue;
            sessionCache[key] = val;
            if (key === titleNorm) document.title = val;
            const nList = uncachedNodes.get(key);
            if (nList) {
              for (const entry of nList) {
                if (entry.node.isConnected) {
                  entry.node.nodeValue = `${entry.lead}${val}${entry.trail}`;
                }
              }
            }
            const aList = uncachedAttrs.get(key);
            if (aList) {
              for (const entry of aList) {
                if (entry.el.isConnected) {
                  entry.el.setAttribute(entry.attr, val);
                }
              }
            }
          }
        } finally {
          mutatingDom = false;
        }
        saveSessionCache(targetLang, sessionCache);
      }
    } catch {
      // keep existing static translations on offline/network error
    }
  }

  function setLang(nextLang: SupportedLang) {
    currentLang = nextLang;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // ignore
    }
    writeCookie(COOKIE_KEY, nextLang);
    translateDom(nextLang);
  }

  // Wire all LanguageSwitcher dropdowns on the page
  function closeAllMenus() {
    document.querySelectorAll<HTMLElement>('[data-hh-lang-root]').forEach((root) => {
      const btn = root.querySelector<HTMLElement>('[data-hh-lang-btn]');
      const menu = root.querySelector<HTMLElement>('[data-hh-lang-menu]');
      const caret = root.querySelector<HTMLElement>('[data-hh-lang-caret]');
      menu?.classList.add('hidden');
      menu?.classList.remove('grid');
      btn?.setAttribute('aria-expanded', 'false');
      if (caret) caret.textContent = '▾';
    });
  }

  document.querySelectorAll<HTMLElement>('[data-hh-lang-root]').forEach((root) => {
    const btn = root.querySelector<HTMLElement>('[data-hh-lang-btn]');
    const menu = root.querySelector<HTMLElement>('[data-hh-lang-menu]');
    const caret = root.querySelector<HTMLElement>('[data-hh-lang-caret]');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        menu.classList.remove('hidden');
        menu.classList.add('grid');
        btn.setAttribute('aria-expanded', 'true');
        if (caret) caret.textContent = '▴';
      }
    });

    root.querySelectorAll<HTMLElement>('[data-hh-lang-opt]').forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = opt.getAttribute('data-hh-lang-opt');
        closeAllMenus();
        if (isSupportedLang(lang)) setLang(lang);
      });
    });
  });

  document.addEventListener('click', closeAllMenus);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllMenus();
  });

  // Observe dynamic DOM mutations (e.g. WhatsApp chat modal, tooltip, audio subtitle updates, tur-360 thumbnails)
  let moTimer: ReturnType<typeof setTimeout> | null = null;
  const observer = new MutationObserver(() => {
    if (mutatingDom || currentLang === 'ro') return;
    if (moTimer) clearTimeout(moTimer);
    moTimer = setTimeout(() => {
      if (!mutatingDom && currentLang !== 'ro') {
        translateDom(currentLang);
      }
    }, 45);
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });

  // Initial sync & translation if non-RO selected
  syncSwitcherUI(currentLang);
  if (currentLang !== 'ro') {
    translateDom(currentLang);
  }
}
