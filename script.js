/* =========================================================
   CONFIGURACIÓN DEL ESTUDIO Y ANALÍTICA (EDITA SOLO AQUÍ)
   ========================================================= */
const CONFIG = {
  brandName: 'Siena Studio',
  zoneShort: 'CATAY · NORTE DE POPAYÁN',
  address: 'Barrio Catay, Sector Norte · Popayán, Cauca',
  hoursShort: 'Lun – Sáb · 8:30 a.m. a 7:00 p.m.',
  hoursFull: 'Lunes a sábado · 8:30 a.m. – 7:00 p.m. (Domingos previa reserva)',
  whatsappNumber: '573001234567',        // Cambia por tu número real sin + ni espacios
  phoneDisplay: '+57 300 123 4567',      // Cambia por el número visible en la web
  founderName: 'Camila Restrepo',
  founderRole: 'Fundadora & Directora Creativa · Popayán',
  instagramUrl: 'https://instagram.com/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Barrio+Catay+Popayan+Cauca',

  // Sistema de PIN único generado en Apps Script (ej: SIENA-4829)
  promoPrefix: 'SIENA-',
  promoPattern: /^SIENA-\d{4,6}$/,
  promoValidDays: 30,
  promoPercent: 0.15,

  // ===== CONEXIÓN REAL PARA GUARDAR LEADS Y ENVIAR PIN POR CORREO =====
  leadsWebhookUrl: 'https://script.google.com/macros/s/AKfycbz6ghwyAJ5uAoVdt__imDiKTa-SoQgGp_qQeZy_TC-ROyl9XgxgAIBM-X8EiaehbfF9MQ/exec',

  // Opcional: ID de Google Analytics 4 (ej: 'G-XXXXXXXXXX')
  gaMeasurementId: '',

  // Opcional: ID de Meta Pixel
  metaPixelId: '',

  // Popup automático del bono a los 6 segundos (1 vez por sesión)
  autoPopupDelayMs: 6000
};

const STORAGE_KEYS = {
  leads: 'siena_leads_v1',
  events: 'siena_events_v1',
  promoUnlocked: 'siena_promo_unlocked_v1',
  promoPin: 'siena_promo_pin_v1',
  popupShown: 'siena_popup_shown_v1'
};

const SERVICES = [
  { id: 'cejas-diseno', category: 'cejas', label: 'Cejas', name: 'Diseño de cejas (cera o hilo)', desc: 'Visagismo medido a mano y depilación suave.', price: 22000, minutes: 25 },
  { id: 'cejas-laminado', category: 'cejas', label: 'Cejas', name: 'Laminado de cejas orgánico', desc: 'Efecto peinado pluma + hidratación nutritiva.', price: 50000, minutes: 45 },
  { id: 'cejas-henna', category: 'cejas', label: 'Cejas', name: 'Diseño + sombreado en henna', desc: 'Definición suave ajustada a tu subtono de piel.', price: 68000, minutes: 50 },
  { id: 'unas-tradicional', category: 'unas', label: 'Uñas', name: 'Manicura tradicional spa', desc: 'Limpieza, limado, exfoliación e hidratación.', price: 26000, minutes: 45 },
  { id: 'unas-semi', category: 'unas', label: 'Uñas', name: 'Esmaltado semipermanente', desc: 'Manicura rusa limpia y brillo espejo 21+ días.', price: 50000, minutes: 75 },
  { id: 'unas-builder', category: 'unas', label: 'Uñas', name: 'Builder Gel / Nivelación', desc: 'Refuerzo protector para uñas débiles o largas.', price: 60000, minutes: 90 },
  { id: 'unas-softgel', category: 'unas', label: 'Uñas', name: 'Soft Gel / Acrílicas (set completo)', desc: 'Extensión estructural a la medida y color.', price: 120000, minutes: 120 },
  { id: 'combo-duo', category: 'combos', label: 'Combo', name: 'Dúo Cejas + Semipermanente', desc: 'Ahorra $6.000 COP y sal lista en una sola visita.', price: 66000, minutes: 95 },
  { id: 'retiro-seguro', category: 'retiros', label: 'Retiro', name: 'Retiro seguro de sistema anterior', desc: 'Remoción cuidadosa sin debilitar la uña natural.', price: 15000, minutes: 20 }
];

const LOOK_LIBRARY = {
  nails: [
    { id: 'milky-rose', code: 'SIENA · 01', name: 'Milky Rose', short: 'Nude rosado', finish: 'Translúcido Gloss', gradient: 'linear-gradient(155deg, #F7E5DF, #E3BCB0)', accent: 'transparent', desc: 'El favorito atemporal de efecto manos limpias. Aporta luminosidad inmediata y favorece todos los tonos de piel.', ideal: 'Soft Gel, Builder Gel o Semipermanente', wear: '21 a 28 días' },
    { id: 'glazed-vanilla', code: 'SIENA · 02', name: 'Glazed Vanilla', short: 'Perlado suave', finish: 'Efecto Chrome Perla', gradient: 'linear-gradient(155deg, #FFFDF8, #EAE0D2)', accent: 'transparent', desc: 'Base crema translúcida sellada con polvo perla ultrafino. Refleja la luz natural con elegancia minimalista.', ideal: 'Uñas almendradas o cortas cuadradas', wear: '21 a 25 días' },
    { id: 'espresso-mocha', code: 'SIENA · 03', name: 'Espresso Mocha', short: 'Café intenso', finish: 'Cremoso Alto Brillo', gradient: 'linear-gradient(155deg, #6E4F41, #3D2820)', accent: 'transparent', desc: 'Un marrón cálido inspirado en el café caucano. Sofisticado, moderno y perfecto para destacar en uñas cortas.', ideal: 'Semipermanente o Builder Gel', wear: '21 a 28 días' },
    { id: 'vino-borgona', code: 'SIENA · 04', name: 'Vino Borgoña', short: 'Rojo profundo', finish: 'Gel Espejo', gradient: 'linear-gradient(155deg, #8B2F3B, #4E1620)', accent: 'transparent', desc: 'Clásico de noche con subtono cálido. Estiliza las manos y mantiene su intensidad intacta semana tras semana.', ideal: 'Eventos, grados y cenas', wear: '21 a 25 días' },
    { id: 'micro-french-gold', code: 'SIENA · 05', name: 'Micro Francés Oro', short: 'Nude + línea oro', finish: 'Minimal Nail Art', gradient: 'linear-gradient(155deg, #F6E6DF, #E8CDC3)', accent: '#C9A47B', desc: 'Base leche rosada con una línea francesa ultrafina en dorado champán. Delicado para novias o uso diario.', ideal: 'Novias, grados y Builder Gel', wear: '21 a 28 días' },
    { id: 'terracota-suave', code: 'SIENA · 06', name: 'Terracota Siena', short: 'Ladrillo cálido', finish: 'Satinado Editorial', gradient: 'linear-gradient(155deg, #C97663, #9B4E3F)', accent: 'transparent', desc: 'Nuestro tono insignia: un coral tierra equilibrado que ilumina las manos en cualquier clima.', ideal: 'Semipermanente o Soft Gel', wear: '21 a 25 días' }
  ],
  brows: [
    { id: 'laminado-pluma', code: 'BROW · 01', name: 'Laminado Efecto Pluma', short: 'Orgánico elevado', finish: 'Brow Lamination', gradient: 'linear-gradient(135deg, #6B5344, #3E2D24)', accent: 'transparent', desc: 'Redirecciona suavemente el vello para dar sensación de mayor volumen, simetría y frescura sin rigidez.', ideal: 'Cejas rebeldes o con pequeños espacios', wear: '4 a 6 semanas' },
    { id: 'henna-soft', code: 'BROW · 02', name: 'Henna Soft Brown', short: 'Sombreado suave', finish: 'Efecto Maquillaje Natural', gradient: 'linear-gradient(135deg, #7D5B46, #4C3426)', accent: 'transparent', desc: 'Define la cola y el arco de la ceja con un degradado suave al inicio para evitar bordes marcados.', ideal: 'Quienes desean despertar listas sin lápiz', wear: '7 a 10 días en piel · 3 sem. en vello' },
    { id: 'visagismo-puro', code: 'BROW · 03', name: 'Visagismo Puro', short: 'Limpieza armónica', finish: 'Hilo o Cera Suave', gradient: 'linear-gradient(135deg, #8F7360, #5A463A)', accent: 'transparent', desc: 'Mapeo geométrico respetando tu grosor natural. Limpia el contorno y equilibra ambas cejas con precisión.', ideal: 'Mantenimiento mensual y pieles sensibles', wear: '3 a 4 semanas' }
  ]
};

const selectedServiceIds = new Set(['combo-duo']);
let promoApplied = false;
let appliedPromoPin = '';
let savedLookName = '';
let currentLibTab = 'nails';
let currentLook = LOOK_LIBRARY.nails[0];

const cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
});

document.addEventListener('DOMContentLoaded', () => {
  initAnalyticsProviders();
  applyConfig();
  initScrollEffects();
  initMobileMenu();
  initExperiencePresets();
  initColorLibrary();
  initServiceBuilder();
  initPromoAndLeads();
  initGiftCardBuilder();
  initVipStamps();
  initAccordions();
  initBookingForm();
  initLightbox();
  initRevealAnimations();

  // Restaurar estado si el usuario ya solicitó su PIN o lo ingresó antes en este navegador
  if (localStorage.getItem(STORAGE_KEYS.promoUnlocked) === '1') {
    const savedPin = localStorage.getItem(STORAGE_KEYS.promoPin) || '';
    unlockPromoVisuals('', savedPin);
  }
});

function getPromoPercentText() {
  return `${Math.round(CONFIG.promoPercent * 100)}%`;
}

function formatDuration(minutes) {
  if (minutes <= 0) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

function buildWaUrl(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/* =========================================================
   MOTOR DE ANALÍTICA & GUARDADO DE LEADS
   ========================================================= */
function initAnalyticsProviders() {
  if (CONFIG.gaMeasurementId && /^G-[A-Z0-9]+$/i.test(CONFIG.gaMeasurementId)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.gaMeasurementId}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.gaMeasurementId);
  }

  if (CONFIG.metaPixelId && /^\d+$/.test(CONFIG.metaPixelId)) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
    /* eslint-enable */
  }
}

function trackEvent(eventName, params = {}) {
  const entry = { event: eventName, timestamp: new Date().toISOString(), ...params };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.events) || '[]');
    saved.push(entry);
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(saved.slice(-200)));
  } catch (_) {}

  if (typeof window.gtag === 'function') window.gtag('event', eventName, params);
  if (typeof window.fbq === 'function') window.fbq('trackCustom', eventName, params);
}

function getCurrentQuoteSnapshot() {
  const chosen = SERVICES.filter((s) => selectedServiceIds.has(s.id));
  const subtotal = chosen.reduce((acc, s) => acc + s.price, 0);
  const total = promoApplied ? subtotal - Math.round(subtotal * CONFIG.promoPercent) : subtotal;
  return {
    servicios_cotizados: chosen.map((s) => s.name).join(' | '),
    total_cop: total
  };
}

async function saveLead(leadData) {
  const quote = getCurrentQuoteSnapshot();
  const payload = {
    fecha: new Date().toISOString(),
    nombre: leadData.nombre || '',
    correo: leadData.correo || '',
    telefono: leadData.telefono || '',
    interes: leadData.interes || '',
    cumpleanos: leadData.cumpleanos || '',
    tono_elegido: savedLookName || '',
    servicios_cotizados: quote.servicios_cotizados,
    total_cop: quote.total_cop,
    cupon: appliedPromoPin || 'PIN_POR_CORREO',
    origen: leadData.origen || 'web',
    acepta_datos: Boolean(leadData.acepta_datos),
    pagina: window.location.href
  };

  // Copia local en el navegador (útil para pruebas)
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
    list.push(payload);
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(list));
  } catch (_) {}

  trackEvent('lead_capturado', {
    origen: payload.origen,
    interes: payload.interes,
    tono: payload.tono_elegido
  });
  if (typeof window.fbq === 'function') window.fbq('track', 'Lead');

  // Envío real a Google Sheets / Apps Script (genera PIN único y envía el correo)
  if (CONFIG.leadsWebhookUrl) {
    try {
      await fetch(CONFIG.leadsWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      // No bloqueamos la experiencia de la clienta si falla la red
    }
  }

  return payload;
}

// Utilidades de prueba desde la consola del navegador: verLeadsLocales() / exportarLeadsCSV()
window.verLeadsLocales = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
window.exportarLeadsCSV = () => {
  const rows = window.verLeadsLocales();
  if (!rows.length) {
    console.info('No hay registros guardados aún en este navegador.');
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'leads-siena-studio.csv';
  a.click();
};

/* =========================================================
   CONFIGURACIÓN VISUAL Y ENLACES
   ========================================================= */
function applyConfig() {
  document.querySelectorAll('[data-brand]').forEach((el) => (el.textContent = CONFIG.brandName));
  document.querySelectorAll('[data-zone-short]').forEach((el) => (el.textContent = CONFIG.zoneShort));
  document.querySelectorAll('[data-address]').forEach((el) => (el.textContent = CONFIG.address));
  document.querySelectorAll('[data-hours-short]').forEach((el) => (el.textContent = CONFIG.hoursShort));
  document.querySelectorAll('[data-hours]').forEach((el) => (el.textContent = CONFIG.hoursFull));
  document.querySelectorAll('[data-phone-display]').forEach((el) => (el.textContent = CONFIG.phoneDisplay));
  document.querySelectorAll('[data-founder-name]').forEach((el) => (el.textContent = CONFIG.founderName));
  document.querySelectorAll('[data-founder-role]').forEach((el) => (el.textContent = CONFIG.founderRole));

  const generalMsg = `¡Hola ${CONFIG.brandName}! Quiero consultar horarios disponibles para agendar una cita en Popayán.`;
  document.querySelectorAll('[data-wa-general]').forEach((el) => {
    el.setAttribute('href', buildWaUrl(generalMsg));
    el.addEventListener('click', () => trackEvent('clic_whatsapp', { origen: 'flotante' }));
  });

  document.querySelectorAll('[data-instagram]').forEach((el) => el.setAttribute('href', CONFIG.instagramUrl));
  document.getElementById('mapsLink')?.setAttribute('href', CONFIG.mapsUrl);

  const eventsBtn = document.getElementById('eventsWaBtn');
  if (eventsBtn) {
    eventsBtn.setAttribute('href', buildWaUrl(`¡Hola ${CONFIG.brandName}! Quiero cotizar un paquete grupal / evento privado en Popayán.`));
    eventsBtn.addEventListener('click', () => trackEvent('evento_grupal_clic'));
  }

  const referBtn = document.getElementById('referFriendBtn');
  if (referBtn) {
    const shareText = `Te recomiendo ${CONFIG.brandName} en Popayán para cejas y uñas ✨ Si agendas tu primera cita dando mi nombre, las dos ganamos $15.000 COP de bono.`;
    referBtn.setAttribute('href', `https://wa.me/?text=${encodeURIComponent(shareText)}`);
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initScrollEffects() {
  const progressBar = document.getElementById('progressBar');
  const navbar = document.getElementById('navbar');
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollTop > 24);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initExperiencePresets() {
  const presets = {
    luxury: ['cejas-laminado', 'unas-builder'],
    signature: ['unas-semi'],
    express: ['cejas-diseno', 'unas-tradicional'],
    retiro: ['retiro-seguro']
  };
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ids = presets[btn.dataset.preset];
      if (!ids) return;
      selectedServiceIds.clear();
      ids.forEach((id) => selectedServiceIds.add(id));
      trackEvent('experiencia_elegida', { nivel: btn.dataset.preset });
      document.dispatchEvent(new CustomEvent('services:updated'));
      document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initColorLibrary() {
  const listEl = document.getElementById('swatchList');
  const capsuleEl = document.getElementById('nailCapsule');
  const accentEl = document.getElementById('nailAccent');
  const codeEl = document.getElementById('previewCode');
  const finishEl = document.getElementById('previewFinish');
  const nameEl = document.getElementById('previewName');
  const descEl = document.getElementById('previewDesc');
  const idealEl = document.getElementById('previewIdeal');
  const wearEl = document.getElementById('previewWear');
  const saveBtn = document.getElementById('saveLookBtn');
  const noticeEl = document.getElementById('savedLookNotice');
  if (!listEl) return;

  const renderPreview = (look) => {
    currentLook = look;
    capsuleEl.style.background = look.gradient;
    capsuleEl.classList.toggle('is-brow', currentLibTab === 'brows');
    accentEl.style.borderTopColor = look.accent;
    codeEl.textContent = look.code;
    finishEl.textContent = look.finish;
    nameEl.textContent = look.name;
    descEl.textContent = look.desc;
    idealEl.textContent = look.ideal;
    wearEl.textContent = look.wear;
    noticeEl.textContent = savedLookName === look.name ? '✓ Guardado en tu cotización' : '';
  };

  const renderSwatches = () => {
    const items = LOOK_LIBRARY[currentLibTab];
    listEl.innerHTML = items.map((item) => `
      <button type="button" class="swatch-item ${item.id === currentLook.id ? 'is-active' : ''}" data-look-id="${item.id}">
        <span class="swatch-dot" style="background:${item.gradient};"></span>
        <div><strong>${item.name}</strong><span>${item.short}</span></div>
      </button>
    `).join('');

    listEl.querySelectorAll('.swatch-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = items.find((i) => i.id === btn.dataset.lookId);
        if (!chosen) return;
        renderPreview(chosen);
        renderSwatches();
      });
    });
  };

  document.querySelectorAll('[data-lib-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentLibTab = tab.dataset.libTab;
      currentLook = LOOK_LIBRARY[currentLibTab][0];
      document.querySelectorAll('[data-lib-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderPreview(currentLook);
      renderSwatches();
    });
  });

  saveBtn?.addEventListener('click', () => {
    savedLookName = currentLook.name;
    noticeEl.textContent = '✓ Guardado en tu cotización';
    trackEvent('tono_elegido', { tipo: currentLibTab, tono: savedLookName });
    document.dispatchEvent(new CustomEvent('services:updated'));
  });

  renderPreview(currentLook);
  renderSwatches();
}

function initServiceBuilder() {
  const picker = document.getElementById('servicePicker');
  const summaryList = document.getElementById('summaryList');
  const durationEl = document.getElementById('summaryDuration');
  const stampsEl = document.getElementById('summaryStamps');
  const discountRow = document.getElementById('discountRow');
  const discountLabel = document.getElementById('discountLabel');
  const discountEl = document.getElementById('summaryDiscount');
  const totalEl = document.getElementById('summaryTotal');
  const bookBtn = document.getElementById('bookSelectionBtn');
  const promoInput = document.getElementById('promoInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoFeedback = document.getElementById('promoFeedback');
  const lookPill = document.getElementById('selectedLookPill');
  const lookText = document.getElementById('selectedLookText');
  const clearLookBtn = document.getElementById('clearLookBtn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  if (!picker) return;

  let activeFilter = 'todos';

  const renderPicker = () => {
    const visible = activeFilter === 'todos' ? SERVICES : SERVICES.filter((item) => item.category === activeFilter);
    picker.innerHTML = visible.map((item) => {
      const selected = selectedServiceIds.has(item.id);
      return `
        <button type="button" class="service-option ${selected ? 'is-selected' : ''}" data-service-id="${item.id}" aria-pressed="${selected}">
          <div class="service-option__top">
            <span class="service-option__cat">${item.label}</span>
            <span class="service-option__check" aria-hidden="true">✓</span>
          </div>
          <div>
            <div class="service-option__name">${item.name}</div>
            <div class="service-option__desc">${item.desc}</div>
          </div>
          <div class="service-option__meta">
            <strong class="service-option__price">${cop.format(item.price)}</strong>
            <span class="service-option__time">~${formatDuration(item.minutes)}</span>
          </div>
        </button>
      `;
    }).join('');

    picker.querySelectorAll('.service-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.serviceId;
        if (selectedServiceIds.has(id)) selectedServiceIds.delete(id);
        else {
          selectedServiceIds.add(id);
          trackEvent('servicio_seleccionado', { servicio_id: id });
        }
        renderPicker();
        renderSummary();
      });
    });
  };

  const renderSummary = () => {
    const percentText = getPromoPercentText();

    if (savedLookName) {
      lookPill.hidden = false;
      lookText.textContent = savedLookName;
    } else {
      lookPill.hidden = true;
    }

    const chosen = SERVICES.filter((s) => selectedServiceIds.has(s.id));
    if (chosen.length === 0) {
      summaryList.innerHTML = '<li class="summary-empty">Selecciona uno o más servicios para cotizar tu cita.</li>';
      durationEl.textContent = '0 min';
      stampsEl.textContent = '0 sellos';
      discountRow.hidden = true;
      totalEl.textContent = '$0 COP';
      bookBtn.classList.add('is-disabled');
      bookBtn.setAttribute('href', '#');
      return;
    }

    const subtotal = chosen.reduce((acc, s) => acc + s.price, 0);
    const totalMinutes = chosen.reduce((acc, s) => acc + s.minutes, 0);
    const discountAmount = promoApplied ? Math.round(subtotal * CONFIG.promoPercent) : 0;
    const finalTotal = subtotal - discountAmount;

    summaryList.innerHTML = chosen.map((s) => `<li><span>${s.name}</span><strong>${cop.format(s.price)}</strong></li>`).join('');
    durationEl.textContent = formatDuration(totalMinutes);
    stampsEl.textContent = `${chosen.length} ${chosen.length === 1 ? 'sello' : 'sellos'}`;

    if (promoApplied) {
      discountRow.hidden = false;
      discountEl.textContent = `-${cop.format(discountAmount)} COP`;
      if (appliedPromoPin) {
        if (discountLabel) discountLabel.textContent = `Descuento (${appliedPromoPin} · ${percentText})`;
        promoInput.value = appliedPromoPin;
        promoFeedback.classList.remove('is-error');
        promoFeedback.textContent = `✓ PIN ${appliedPromoPin} aplicado (se verifica al agendar · ${percentText} OFF).`;
      } else {
        if (discountLabel) discountLabel.textContent = `Descuento bienvenida (${percentText})`;
        promoFeedback.classList.remove('is-error');
        promoFeedback.textContent = `✓ ${percentText} OFF simulado. Escribe el PIN ${CONFIG.promoPrefix}XXXX de tu correo al agendar.`;
      }
    } else {
      discountRow.hidden = true;
    }

    totalEl.textContent = `${cop.format(finalTotal)} COP`;

    const lines = chosen.map((s) => `• ${s.name} (${cop.format(s.price)})`).join('\n');
    const lookLine = savedLookName ? `\nEstilo/tono de referencia: ${savedLookName}` : '';
    const promoLine = appliedPromoPin
      ? `\nPIN de descuento: ${appliedPromoPin} (-${percentText} primera visita, por validar)`
      : promoApplied
        ? `\nBono solicitado: PIN personal enviado a mi correo (-${percentText} primera visita, por validar)`
        : '';
    const message = `¡Hola ${CONFIG.brandName}! Armé mi cita desde la página web:\n\n${lines}${lookLine}${promoLine}\n\nTotal estimado: ${cop.format(finalTotal)} COP (~${formatDuration(totalMinutes)}). ¿Qué horarios tienen disponibles en Popayán?`;

    bookBtn.classList.remove('is-disabled');
    bookBtn.setAttribute('href', buildWaUrl(message));
  };

  bookBtn?.addEventListener('click', () => {
    const snap = getCurrentQuoteSnapshot();
    trackEvent('clic_whatsapp', {
      origen: 'cotizador',
      total_cop: snap.total_cop,
      cupon: appliedPromoPin || (promoApplied ? 'PIN_POR_CORREO' : 'ninguno')
    });
  });

  const applyCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (CONFIG.promoPattern.test(code)) {
      appliedPromoPin = code;
      promoApplied = true;
      localStorage.setItem(STORAGE_KEYS.promoUnlocked, '1');
      localStorage.setItem(STORAGE_KEYS.promoPin, code);
      trackEvent('cupon_aplicado', { cupon: code, origen: 'cotizador' });
      unlockPromoVisuals('', code);
    } else {
      appliedPromoPin = '';
      promoApplied = false;
      localStorage.removeItem(STORAGE_KEYS.promoPin);
      promoFeedback.classList.add('is-error');
      promoFeedback.textContent = `Formato no válido. Usa tu PIN personal del correo (ej: ${CONFIG.promoPrefix}4829) o regístrate arriba para recibirlo.`;
      renderSummary();
    }
  };

  applyPromoBtn?.addEventListener('click', () => applyCode(promoInput.value));
  promoInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyCode(promoInput.value);
    }
  });
  clearLookBtn?.addEventListener('click', () => {
    savedLookName = '';
    renderSummary();
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderPicker();
    });
  });

  document.addEventListener('services:updated', () => {
    renderPicker();
    renderSummary();
  });

  renderPicker();
  renderSummary();
}

/* =========================================================
   BONO VISUAL DE DESCUENTO + POPUP + CAPTURA DE LEADS
   ========================================================= */
function unlockPromoVisuals(leadName = '', pin = '') {
  promoApplied = true;
  if (pin) {
    appliedPromoPin = pin;
    localStorage.setItem(STORAGE_KEYS.promoPin, pin);
  }
  localStorage.setItem(STORAGE_KEYS.promoUnlocked, '1');

  const percentText = getPromoPercentText();
  const codeDisplay = document.getElementById('ticketCodeDisplay');
  const statusEl = document.getElementById('ticketStatus');
  if (codeDisplay) codeDisplay.textContent = pin || `${CONFIG.promoPrefix}••••`;
  if (statusEl) {
    statusEl.textContent = pin ? 'PIN aplicado ✓' : 'Enviado a tu correo ✓';
    statusEl.classList.add('is-unlocked');
  }

  const voucherWaBtn = document.getElementById('voucherWaBtn');
  if (voucherWaBtn) {
    const pinMsg = pin
      ? `mi PIN ${pin} (${percentText} OFF)`
      : `mi PIN personal de ${percentText} OFF enviado a mi correo`;
    const msg = `¡Hola ${CONFIG.brandName}! ${leadName ? `Soy ${leadName}. ` : ''}Acabo de solicitar ${pinMsg} para mi primera cita en Popayán.`;
    voucherWaBtn.setAttribute('href', buildWaUrl(msg));
  }

  document.dispatchEvent(new CustomEvent('services:updated'));
}

function initPromoAndLeads() {
  const modal = document.getElementById('promoModal');
  const teaser = document.getElementById('promoTeaser');
  const openTeaserBtn = document.getElementById('openTeaserBtn');
  const closeTeaserBtn = document.getElementById('closeTeaserBtn');
  const TEASER_DISMISSED_KEY = 'siena_teaser_dismissed_v1';

  // Sincroniza el porcentaje desde CONFIG en el popup y la tarjeta flotante
  const percentText = getPromoPercentText();
  document.querySelectorAll('[data-promo-percent]').forEach((el) => (el.textContent = percentText));

  const isUnlocked = () => localStorage.getItem(STORAGE_KEYS.promoUnlocked) === '1';
  const hideTeaser = () => { if (teaser) teaser.hidden = true; };
  const showTeaser = () => {
    if (teaser && !isUnlocked() && !sessionStorage.getItem(TEASER_DISMISSED_KEY)) {
      teaser.hidden = false;
    }
  };

  const openModal = (origin = 'boton') => {
    if (!modal) return;
    hideTeaser();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    trackEvent('popup_bono_abierto', { origen: origin });
  };

  const closeModal = (showFloatingCard = true) => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (showFloatingCard) showTeaser();
  };

  document.querySelectorAll('[data-open-promo]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openPromo));
  });
  modal?.querySelectorAll('[data-close-promo]').forEach((el) => {
    el.addEventListener('click', () => closeModal(true));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) closeModal(true);
  });

  // Clic en la tarjetita flotante vuelve a abrir el popup grande
  openTeaserBtn?.addEventListener('click', () => openModal('tarjeta_flotante'));
  // Clic en la X de la tarjetita la oculta durante esta sesión
  closeTeaserBtn?.addEventListener('click', () => {
    sessionStorage.setItem(TEASER_DISMISSED_KEY, '1');
    hideTeaser();
  });

  document.getElementById('goToCalcAfterPopup')?.addEventListener('click', () => {
    closeModal(false);
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Primera visita: abre el popup superpuesto automáticamente
  if (!isUnlocked()) {
    if (!sessionStorage.getItem(STORAGE_KEYS.popupShown)) {
      setTimeout(() => {
        if (!document.getElementById('lightboxModal')?.classList.contains('is-open')) {
          sessionStorage.setItem(STORAGE_KEYS.popupShown, '1');
          openModal('automatico');
        }
      }, CONFIG.autoPopupDelayMs);
    } else {
      // Si ya lo cerró en esta misma sesión, deja visible la tarjetita flotante
      showTeaser();
    }
  }

  // Envío de formularios hacia Google Sheets (Apps Script genera PIN único y lo envía por correo)
  const handleLeadSubmit = async (form, feedbackEl, onSuccess) => {
    const fd = new FormData(form);
    const data = {
      nombre: String(fd.get('nombre') || '').trim(),
      correo: String(fd.get('correo') || '').trim(),
      telefono: String(fd.get('telefono') || '').trim(),
      interes: String(fd.get('interes') || 'Bono 15% primera visita'),
      cumpleanos: String(fd.get('cumpleanos') || ''),
      acepta_datos: fd.get('acepta_datos') === 'on',
      origen: form.dataset.leadOrigin || 'web'
    };

    const digits = data.telefono.replace(/\D/g, '');
    if (digits.length < 7) {
      if (feedbackEl) {
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Ingresa un número de WhatsApp válido (mínimo 7 dígitos).';
      }
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent;
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Enviando PIN...'; }

    await saveLead(data);
    unlockPromoVisuals(data.nombre);
    hideTeaser();

    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalText; }
    onSuccess(data);
  };

  const voucherForm = document.getElementById('voucherForm');
  voucherForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLeadSubmit(voucherForm, document.getElementById('voucherFeedback'), () => {
      voucherForm.hidden = true;
      document.getElementById('voucherSuccess').hidden = false;
    });
  });

  const modalVoucherForm = document.getElementById('modalVoucherForm');
  modalVoucherForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLeadSubmit(modalVoucherForm, document.getElementById('modalVoucherFeedback'), () => {
      modalVoucherForm.hidden = true;
      document.getElementById('modalVoucherSuccess').hidden = false;
    });
  });

  const clubForm = document.getElementById('clubForm');
  clubForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const clubFeedback = document.getElementById('clubFeedback');
    handleLeadSubmit(clubForm, clubFeedback, () => {
      clubFeedback.classList.remove('is-error');
      clubFeedback.textContent = `✓ ¡Registrada! Revisa tu correo: te enviamos tu PIN personal de 1 uso (${percentText} OFF, válido por ${CONFIG.promoValidDays} días). Si no lo ves, revisa Spam.`;
      clubForm.reset();
    });
  });
}

function initGiftCardBuilder() {
  const chips = document.querySelectorAll('[data-gift-amount]');
  const input = document.getElementById('giftRecipientInput');
  const amountPreview = document.getElementById('giftAmountPreview');
  const recipientPreview = document.getElementById('giftRecipientPreview');
  const buyBtn = document.getElementById('buyGiftBtn');
  if (!buyBtn) return;

  let amount = 80000;
  const updateGift = () => {
    const recipient = input?.value.trim() || 'Alguien especial';
    amountPreview.textContent = `${cop.format(amount)} COP`;
    recipientPreview.textContent = recipient;
    buyBtn.setAttribute('href', buildWaUrl(`¡Hola ${CONFIG.brandName}! Quiero comprar un Bono de Regalo digital por ${cop.format(amount)} COP para ${recipient}.`));
  };
  buyBtn.addEventListener('click', () => trackEvent('bono_regalo_solicitado', { valor_cop: amount }));

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      amount = Number(chip.dataset.giftAmount);
      chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      updateGift();
    });
  });
  input?.addEventListener('input', updateGift);
  updateGift();
}

function initVipStamps() {
  const grid = document.getElementById('stampGrid');
  const statusEl = document.getElementById('stampStatus');
  const msgEl = document.getElementById('stampMessage');
  const resetBtn = document.getElementById('resetStamps');
  if (!grid) return;

  let stamps = 4;
  const render = () => {
    grid.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const stamped = i <= stamps;
      const gift = i === 10;
      btn.className = `stamp-btn ${stamped ? 'is-stamped' : ''} ${gift ? 'is-gift' : ''}`;
      btn.textContent = gift ? '30%' : stamped ? '✓' : i;
      btn.addEventListener('click', () => { stamps = i; render(); });
      grid.appendChild(btn);
    }
    statusEl.textContent = `${stamps} / 10 sellos`;
    msgEl.textContent = stamps >= 10 ? '¡Desbloqueaste tu 30% OFF VIP en tu próxima visita!' : `Te ${10 - stamps === 1 ? 'falta 1 sello' : `faltan ${10 - stamps} sellos`} para tu 30% OFF.`;
  };
  resetBtn?.addEventListener('click', () => { stamps = 1; render(); });
  render();
}

function initAccordions() {
  document.querySelectorAll('.accordion').forEach((group) => {
    const items = group.querySelectorAll('.accordion__item');
    items.forEach((item) => {
      item.querySelector('.accordion__trigger')?.addEventListener('click', () => {
        const open = item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.accordion__trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('is-open');
          item.querySelector('.accordion__trigger')?.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
}

function initBookingForm() {
  const quickForm = document.getElementById('quickBookingForm');
  quickForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const day = document.getElementById('preferredDay').value;
    const note = document.getElementById('serviceNote').value.trim();
    const consent = document.getElementById('bookingConsent').checked;

    const chosenNames = SERVICES.filter((s) => selectedServiceIds.has(s.id)).map((s) => s.name).join(', ');
    const serviceText = note || chosenNames || 'Asesoría de cejas y uñas';

    await saveLead({
      nombre: name,
      correo: email,
      telefono: phone,
      interes: serviceText,
      acepta_datos: consent,
      origen: 'reserva_rapida'
    });

    const lookText = savedLookName ? ` · Estilo: ${savedLookName}` : '';
    const promoText = appliedPromoPin
      ? ` · PIN: ${appliedPromoPin} (${getPromoPercentText()} OFF)`
      : promoApplied
        ? ` · Bono: PIN personal enviado al correo (${getPromoPercentText()} OFF)`
        : '';
    const message = `¡Hola ${CONFIG.brandName}! Soy ${name} (${phone} · ${email}). Quiero agendar cita en Popayán para: ${serviceText}${lookText}${promoText}. Horario preferido: ${day}.`;
    window.open(buildWaUrl(message), '_blank', 'noopener,noreferrer');
  });
}

function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  if (!modal || !img) return;
  const open = (src, text) => {
    img.src = src;
    caption.textContent = text || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => open(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption));
  });
  modal.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  elements.forEach((el) => observer.observe(el));
}