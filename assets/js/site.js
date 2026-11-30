/* MColoTV : effets propres au projet. Le socle gère l'ouverture, le voile (forme « essuie-glace », voile.js),
   l'en-tête, les mesures et la bibliothèque d'effets posés par attributs dans les pages.
   Effets du plan (data-effet) : essuie-glace, pluie, dashcam, convoi, phares, ligne-blanche, portrait, neon,
   tableau-de-bord, verdict, viseur, ruban-miniatures, vapeur, ticket, gps, cb. */
import { demarrer, boucle, quand, suivre, lacher, bloquerDefilement, debloquerDefilement } from './socle/index.js?v=2';
import { secteur } from './socle/voile.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordi = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Pluie sur le pare-brise (intro et ouverture de l'accueil) ----------
   Les gouttes arrivent une à une, certaines glissent ; avec balai, un essuie-glace dessiné dans le canvas
   (donc sous le texte) repasse toutes les 8 s et efface les gouttes sur son passage. Un clic sur le pare-brise
   le déclenche aussi. */
function pluie(canvas, { densite = 70, vitesse = 1, balai = false } = {}) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, gouttes = [], max = 0, t = 0, cycle = -1, prochain = Infinity;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const nouvelle = () => ({ x: Math.random() * w, y: Math.random() * h, r: 1.4 + Math.random() * 3.6, v: 0, glisse: Math.random() < 0.4, pause: 0.5 + Math.random() * 3 });
  const taille = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    max = Math.round(densite * (w * h) / (1440 * 900)) + 14;
    gouttes = Array.from({ length: max }, nouvelle);
  };
  const px = () => w / 2, py = () => h * 1.06, R = () => Math.hypot(w / 2, h * 1.06) + 20;
  const angleDe = (g) => Math.atan2(py() - g.y, g.x - px()) * 180 / Math.PI;
  const angleBalai = (c) => { /* aller (gauche vers droite) puis retour, 1,6 s */ const k = c < 0.5 ? c / 0.5 : (1 - c) / 0.5; const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; return 180 - 180 * e; };
  const dessinerBalai = (a) => {
    const r = R(), x = px(), y = py(), rad = a * Math.PI / 180, ex = x + Math.cos(rad) * r, ey = y - Math.sin(rad) * r;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(4,5,6,.95)'; ctx.lineWidth = Math.max(14, w / 70); ctx.beginPath(); ctx.moveTo(x + Math.cos(rad) * r * 0.08, y - Math.sin(rad) * r * 0.08); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,156,166,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(rad) * r * 0.9, y - Math.sin(rad) * r * 0.9); ctx.stroke();
  };
  const dessiner = (dt) => {
    t += dt;
    ctx.clearRect(0, 0, w, h);
    let a = null, avant = null;
    if (balai) {
      if (cycle < 0 && t >= prochain) cycle = 0;
      if (cycle >= 0) {
        avant = angleBalai(cycle); cycle += dt / 1.6; a = angleBalai(Math.min(cycle, 1));
        if (cycle >= 1) { cycle = -1; prochain = t + 8; a = null; }
      }
    }
    for (const g of gouttes) {
      if (a !== null && avant !== null) {
        const ag = angleDe(g), lo = Math.min(a, avant) - 1.5, hi = Math.max(a, avant) + 1.5;
        if (ag >= lo && ag <= hi) { g.r = 0; g.pause = 0.6 + Math.random() * 4; g.v = 0; }
      }
      if (g.r === 0) { g.pause -= dt; if (g.pause <= 0) Object.assign(g, nouvelle(), { pause: 1 + Math.random() * 3 }); continue; }
      if (g.glisse) {
        g.pause -= dt;
        if (g.pause <= 0) { g.v = Math.min(g.v + dt * 60 * vitesse, 140 * vitesse); g.y += g.v * dt; }
        if (g.y > h + 10) { g.r = 0; g.pause = Math.random() * 2; }
      }
      const grad = ctx.createRadialGradient(g.x - g.r * 0.3, g.y - g.r * 0.4, 0, g.x, g.y, g.r * 1.4);
      grad.addColorStop(0, 'rgba(255,240,215,.75)');
      grad.addColorStop(0.5, 'rgba(255,200,130,.22)');
      grad.addColorStop(1, 'rgba(255,200,130,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(g.x, g.y, g.r, g.r * (g.v > 20 ? 1.5 : 1.1), 0, 0, Math.PI * 2); ctx.fill();
      if (g.v > 20) { ctx.strokeStyle = 'rgba(255,230,200,.12)'; ctx.lineWidth = g.r * 0.6; ctx.beginPath(); ctx.moveTo(g.x, g.y - g.r * 6); ctx.lineTo(g.x, g.y); ctx.stroke(); }
    }
    if (a !== null) dessinerBalai(a);
  };
  dessiner.balayer = () => { if (cycle < 0) { cycle = 0; } };
  dessiner.planifier = (sec) => { prochain = t + sec; };
  taille();
  window.addEventListener('resize', taille);
  return dessiner;
}

function pluieAccueil() {
  const c = $('.hero-pluie');
  const d = pluie(c, { densite: 110, vitesse: 1.1, balai: true });
  if (!d) return;
  boucle(c, (dt) => d(Math.min(dt, 0.05)));
  quand('pret', () => d.planifier(0.4));
  /* Un clic ou un toucher sur le pare-brise (hors liens et boutons) déclenche un coup d'essuie-glace ;
     le bouton « Touchez le pare-brise » le dit et le fait aussi au clavier. */
  const hero = c.closest('section');
  const indice = $('[data-essuie-glace]', hero);
  const coup = () => { d.balayer(); if (indice) indice.classList.add('utilise'); };
  hero.addEventListener('click', (e) => { if (!e.target.closest('a, button')) coup(); });
  if (indice) indice.addEventListener('click', coup);
}

/* ---------- Ligne blanche dans la marge : les tirets défilent, le camion avance avec la lecture ---------- */
function ligneBlanche() {
  const el = $('.ligne-blanche');
  if (!el || !ST) return;
  let haut = 0;
  const mesurer = () => { haut = Math.max(0, el.clientHeight - 24); };
  mesurer();
  ST.create({
    start: 0, end: 'max', onRefresh: mesurer,
    onUpdate: (s) => {
      el.style.setProperty('--route', `${(s.scroll() * 0.9) % 40}px`);
      el.style.setProperty('--camion', `${(s.progress * haut).toFixed(1)}px`);
    },
  });
}

/* ---------- Dernière vidéo : le compteur de l'écran de dashcam suit le défilement jusqu'à la durée réelle ---------- */
function dashcam() {
  const el = $('[data-effet="dashcam"]');
  const t = $('[data-dashcam-temps]');
  if (!el || !t || !ST) return;
  const total = 20 * 60 + 3;
  const f = (s) => { const v = Math.round(s * total); return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; };
  const barre = $('[data-dashcam-progres]', el);
  const poser = (p) => { t.textContent = f(p); if (barre) barre.style.setProperty('--lu', p.toFixed(3)); };
  ST.create({ trigger: el, start: 'top 85%', end: 'bottom 30%', onUpdate: (s) => poser(s.progress), onLeave: () => poser(1) });
  gsap.fromTo(el, { y: 40 }, { y: -20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- Épisodes : la rangée se fait défiler au doigt, à la molette ou avec les flèches ; une barre montre
   où l'on en est. Le convoi glisse un peu avec la page et les phares le balaient. ---------- */
function convoi() {
  const sec = $('#episodes');
  const piste = sec && $('.convoi-piste', sec);
  const liste = sec && $('[data-effet="convoi"]', sec);
  const phares = sec && $('.phares', sec);
  if (!sec || !piste || !ST) return;
  const progres = $('[data-convoi-progres]', sec);
  const fleches = $$('[data-convoi]', sec);
  let max = 1, pas = 300;
  const mesurer = () => {
    max = Math.max(1, piste.scrollWidth - piste.clientWidth);
    const carte = $('.carte-video', piste);
    pas = carte ? carte.getBoundingClientRect().width + 20 : 300;
  };
  const maj = () => {
    const x = piste.scrollLeft, p = Math.min(1, x / max);
    if (progres) progres.style.setProperty('--p', (0.12 + 0.88 * p).toFixed(3));
    fleches.forEach((b) => { b.disabled = b.dataset.convoi === '-1' ? x <= 2 : x >= max - 2; });
  };
  mesurer(); maj();
  piste.addEventListener('scroll', maj, { passive: true });
  window.addEventListener('resize', () => { mesurer(); maj(); });
  fleches.forEach((b) => b.addEventListener('click', () => {
    const n = Math.max(1, Math.floor(piste.clientWidth / pas) - 1);
    piste.scrollBy({ left: Number(b.dataset.convoi) * pas * n, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  if (liste) gsap.fromTo(liste, { x: 28 }, { x: -28, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  if (phares) gsap.fromTo(phares, { '--phares': '-40vw' }, { '--phares': '110vw', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- Qui conduit : le portrait monte dans sa fenêtre, la signature glisse ---------- */
function portrait() {
  const el = $('[data-effet="portrait"]');
  if (!el || !ST) return;
  const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo($('.qui-nicolas', el), { y: 36, scale: 0.96 }, { y: 0, scale: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo($('.qui-signature', el), { x: -30, rotate: -6 }, { x: 16, rotate: 0, ease: 'none', scrollTrigger: { ...st } });
}

/* ---------- Enseigne néon : elle s'allume en grésillant à son arrivée (deux éclats en plus d'une seconde) ---------- */
function neon() {
  $$('[data-effet="neon"]').forEach((el) => {
    const img = $('img', el);
    gsap.set(img, { opacity: 0.12 });
    ST.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => {
      gsap.timeline().to(img, { opacity: 0.75, duration: 0.12 }).to(img, { opacity: 0.25, duration: 0.18 }, 0.35)
        .to(img, { opacity: 1, duration: 0.2 }, 0.75);
    } });
  });
}

/* ---------- Dans la cabine : les objets du tableau de bord bougent avec les bosses de la route ---------- */
function tableauDeBord() {
  const el = $('[data-effet="tableau-de-bord"]');
  if (!el || !ST) return;
  const objets = $$('.objet-flotte', el).map((o, i) => ({ y: gsap.quickSetter(o, 'y', 'px'), r: gsap.quickSetter(o, 'rotate', 'deg'), i }));
  ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => {
    const p = s.progress * Math.PI * 7;
    objets.forEach((o) => { o.y(Math.sin(p + o.i * 0.9) * 12); o.r(Math.sin(p * 0.7 + o.i) * 4); });
  } });
}

/* ---------- Vidéos : le viseur se resserre, le ruban de miniatures défile avec la page ---------- */
function viseur() {
  const el = $('[data-effet="viseur"]');
  if (el) gsap.fromTo($('.ecran-hud', el), { scale: 1.06 }, { scale: 0.97, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  const r = $('[data-effet="ruban-miniatures"] .ruban-miniatures-piste');
  if (r) gsap.fromTo(r, { x: 0 }, { x: () => -Math.min(r.scrollWidth * 0.3, 700), ease: 'none', scrollTrigger: { trigger: r, start: 'top bottom', end: 'bottom top', scrub: 0.3, invalidateOnRefresh: true } });
}

/* ---------- Café Bitume (page) : la vapeur monte, l'image se rapproche au défilement ---------- */
function vapeur() {
  const el = $('[data-effet="vapeur"]');
  if (!el) return;
  gsap.fromTo($('.media', el), { y: 0 }, { y: 40, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo($('.vapeur', el), { y: 0, opacity: 1 }, { y: -60, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- Contact : les ondes de la CB, l'image glisse ---------- */
function cb() {
  const el = $('[data-effet="cb"]');
  if (!el) return;
  gsap.fromTo($('.media', el), { y: 0 }, { y: 50, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- ETS2 : le trait du GPS se trace pendant qu'on quitte l'ouverture ---------- */
function gps() {
  const el = $('[data-effet="gps"]');
  if (!el) return;
  gsap.fromTo(el, { '--gps': 0.15 }, { '--gps': 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- Le verdict du bitume : les véhicules avancent au défilement, le visiteur répond, l'avis (simulé)
   de la communauté s'affiche avec l'explication et le lien vers l'épisode ---------- */
function verdict() {
  const sec = $('[data-verdict]');
  if (!sec) return;
  const svg = $('[data-effet="verdict"]', sec);
  const camion = svg && $('[data-camion]', svg), voiture = svg && $('[data-voiture]', svg), alertes = svg ? $$('[data-alerte]', svg) : [];
  if (camion && voiture && ST) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 90%', end: 'bottom 45%', scrub: 0.5 } });
    tl.fromTo(camion, { x: 70, y: 205 }, { x: 220, y: 205, ease: 'none', duration: 1 }, 0)
      .fromTo(voiture, { x: 60, y: 275 }, { x: 300, y: 275, ease: 'none', duration: 0.55 }, 0)
      .to(voiture, { x: 424, y: 205, ease: 'power1.inOut', duration: 0.4 }, 0.55)
      .fromTo(voiture, { rotation: 0 }, { rotation: -14, transformOrigin: '50% 50%', duration: 0.2, ease: 'power1.out', immediateRender: false }, 0.57)
      .to(voiture, { rotation: 0, duration: 0.2, ease: 'power1.in' }, 0.77)
      .fromTo(alertes, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.9);
  }
  const boutons = $$('.reponse', sec);
  const titre = $('[data-verdict-titre]', sec), annonce = $('[data-verdict-annonce]', sec), res = $('.verdict-resultat', sec);
  boutons.forEach((b) => b.addEventListener('click', () => {
    if (sec.classList.contains('repondu')) return;
    const ok = b.hasAttribute('data-juste');
    titre.textContent = ok ? titre.dataset.juste : titre.dataset.faux;
    boutons.forEach((x) => { x.setAttribute('aria-disabled', 'true'); if (x.hasAttribute('data-juste')) x.classList.add('juste'); });
    b.classList.add('choisie'); b.setAttribute('aria-pressed', 'true');
    sec.classList.add('repondu');
    annonce.textContent = `${titre.textContent} ${$('[data-verdict-explication]', sec).textContent}`;
    gsap.fromTo(res, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    if (ST) requestAnimationFrame(() => ST.refresh());
  }));
}

/* ---------- Visionneuse vidéo : ouverte depuis chaque miniature (lecture lancée tout de suite), lien propre (?v=ID) ---------- */
function lecteur() {
  const f = $('[data-lecteur-fenetre]');
  if (!f) return;
  let donnees = [];
  try { donnees = JSON.parse($('#donnees-videos').textContent); } catch {}
  const parId = Object.fromEntries(donnees.map((d) => [d.id, d]));
  const ecran = $('[data-lecteur-ecran]', f), img = $('[data-lecteur-image]', f), lancer = $('[data-lecteur-lancer]', f);
  let retour = null, courant = null;
  const fermer = () => {
    if (f.hidden) return;
    const ifr = $('iframe', ecran); if (ifr) ifr.remove();
    img.hidden = false; lancer.hidden = false;
    f.hidden = true; html().classList.remove('lecteur-ouvert');
    lacher(f); debloquerDefilement('lecteur');
    const u = new URL(location.href); if (u.searchParams.has('v')) { u.searchParams.delete('v'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); }
    if (retour && retour.focus) retour.focus();
  };
  const lire = () => {
    if (!courant || $('iframe', ecran)) return;
    const ifr = document.createElement('iframe');
    ifr.src = `https://www.youtube-nocookie.com/embed/${courant.id}?autoplay=1&rel=0`;
    ifr.title = courant.titre; ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; ifr.allowFullscreen = true;
    ecran.appendChild(ifr); img.hidden = true; lancer.hidden = true;
  };
  const ouvrir = (id, depuis, lecture = false) => {
    const d = parId[id]; if (!d) return false;
    courant = d; retour = depuis || document.activeElement;
    $('[data-lecteur-num]', f).textContent = d.numero + (d.duree ? ` · ${d.duree}` : '');
    $('[data-lecteur-titre]', f).textContent = d.titre;
    img.src = `/assets/images/videos/${d.image}-1280.webp`; img.alt = `${d.numero} : ${d.titre}`;
    $('[data-lecteur-youtube]', f).href = `https://www.youtube.com/watch?v=${d.id}`;
    f.hidden = false; html().classList.add('lecteur-ouvert');
    suivre(f); bloquerDefilement('lecteur');
    gsap.fromTo($('.lecteur-boite', f), { y: 30, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' });
    gsap.fromTo($('.lecteur-fond', f), { opacity: 0 }, { opacity: 1, duration: 0.3 });
    $('.lecteur-x', f).focus();
    if (lecture) lire();
    return true;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-lecteur]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (ouvrir(a.dataset.lecteur, a, true)) {
      e.preventDefault(); e.stopPropagation();
      const u = new URL(location.href);
      if (u.pathname.replace(/\.html$/, '') === '/videos') { u.searchParams.set('v', a.dataset.lecteur); history.replaceState(history.state, '', u.pathname + u.search); }
    }
  }, true);
  lancer.addEventListener('click', lire);
  $$('[data-lecteur-fermer]', f).forEach((b) => b.addEventListener('click', fermer));
  f.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const fs = $$('button:not([hidden]), a[href], iframe', f).filter((x) => x.offsetParent !== null);
    if (!fs.length) return;
    const premier = fs[0], dernier = fs[fs.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });
  /* Lien propre : /videos?v=ID ouvre la vidéo dès l'arrivée. */
  const id = new URLSearchParams(location.search).get('v');
  if (id && parId[id]) quand('pret', () => ouvrir(id, null));
}
const html = () => document.documentElement;

/* ---------- Fil des vidéos : filtres par thème (gardés dans l'adresse) et recherche sans accents ni majuscules ---------- */
function fil() {
  const grille = $('[data-fil-grille]');
  if (!grille) return;
  const cartes = $$('.carte-video--fil', grille);
  const champ = $('[data-fil-recherche]'), statut = $('[data-fil-statut]'), vide = $('[data-fil-vide]');
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/s\b/g, '');
  const params = new URLSearchParams(location.search);
  let theme = params.get('theme') || 'tout';
  if (params.get('q')) champ.value = params.get('q');
  const appliquer = (anime) => {
    const q = norm(champ.value.trim());
    let n = 0;
    cartes.forEach((c) => {
      const ok = (theme === 'tout' || c.dataset.themes.split(' ').includes(theme)) && (!q || norm(c.dataset.texte).includes(q));
      c.hidden = !ok; if (ok) n++;
    });
    $$('[data-fil-filtre]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filFiltre === theme)));
    statut.textContent = statut.dataset.modele.replace('{n}', n);
    vide.hidden = n > 0;
    if (anime) gsap.fromTo(cartes.filter((c) => !c.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: 'power2.out', clearProps: 'transform,opacity' });
    const u = new URL(location.href);
    theme === 'tout' ? u.searchParams.delete('theme') : u.searchParams.set('theme', theme);
    champ.value.trim() ? u.searchParams.set('q', champ.value.trim()) : u.searchParams.delete('q');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    if (ST) requestAnimationFrame(() => ST.refresh());
  };
  $$('[data-fil-filtre]').forEach((b) => b.addEventListener('click', () => { theme = b.dataset.filFiltre; appliquer(true); }));
  let t = 0;
  champ.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => appliquer(true), 160); });
  if (theme !== 'tout' || champ.value) appliquer(false);
}

/* ---------- Café Bitume : formulaire en quatre étapes et ticket de comptoir rempli en direct ---------- */
function histoire() {
  const f = $('[data-histoire]');
  if (!f) return;
  const etapes = $$('.etape', f), progres = $$('[data-etapes-progres] li');
  const prec = $('[data-etape-precedente]', f), suiv = $('[data-etape-suivante]', f), env = $('[data-etape-envoyer]', f);
  let i = 0;
  const montrer = (n, focus) => {
    i = n;
    etapes.forEach((e, k) => e.classList.toggle('active', k === n));
    progres.forEach((p, k) => { p.classList.toggle('actif', k === n); p.classList.toggle('fait', k < n); });
    prec.hidden = n === 0; suiv.hidden = n === etapes.length - 1; env.hidden = n !== etapes.length - 1;
    gsap.fromTo(etapes[n], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' });
    if (focus) { const c = $('input, textarea', etapes[n]); if (c) c.focus({ preventScroll: true }); }
    if (ST) requestAnimationFrame(() => ST.refresh());
  };
  const erreur = (champ, ok) => {
    const p = document.getElementById(champ.id + '-err');
    champ.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (p) p.textContent = ok ? '' : p.dataset.erreur;
    return ok;
  };
  const valide = (n) => {
    let ok = true, premier = null;
    $$('[required]', etapes[n]).forEach((c) => { const v = erreur(c, c.value.trim().length > 1); if (!v && !premier) premier = c; ok = ok && v; });
    const em = $('#h-email', etapes[n]);
    if (em && em.value.trim()) { const v = erreur(em, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())); if (!v && !premier) premier = em; ok = ok && v; }
    if (premier) premier.focus();
    return ok;
  };
  suiv.addEventListener('click', () => { if (valide(i)) montrer(i + 1, true); });
  prec.addEventListener('click', () => montrer(i - 1, true));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valide(0)) { montrer(0, true); valide(0); return; }
    if (!valide(i)) return;
    env.disabled = true; env.setAttribute('aria-disabled', 'true');
    const m = $('[data-message-envoi]', f); m.hidden = false;
    gsap.fromTo('.ticket-papier', { y: 0 }, { y: -10, duration: 0.25, yoyo: true, repeat: 1 });
  });
  /* Ticket. */
  const lignes = Object.fromEntries($$('[data-ligne]').map((l) => [l.dataset.ligne, l]));
  const vide = $('[data-ticket-vide]');
  const ecrire = (cle, val) => {
    const l = lignes[cle]; if (!l) return;
    const dd = $('dd', l), avant = !l.hidden;
    dd.textContent = val; l.hidden = !val;
    if (val && !avant) { l.classList.remove('nouvelle'); void l.offsetWidth; l.classList.add('nouvelle'); }
    vide.hidden = Object.values(lignes).some((x) => !x.hidden);
  };
  const lire = () => {
    ecrire('titre', $('#h-titre').value.trim());
    ecrire('lieu', $('#h-lieu').value.trim());
    const d = $('#h-date').value; ecrire('date', d ? new Date(d + 'T12:00').toLocaleDateString('fr-FR') : '');
    const r = $('input[name="role"]:checked', f); ecrire('role', r ? r.dataset.libelleChoix : '');
    const anonyme = $('input[name="anonyme"]', f).checked, ps = $('#h-pseudo').value.trim();
    ecrire('pseudo', anonyme ? $('[data-ligne="pseudo"] dd').dataset.anonyme : ps);
    ecrire('pour', $$('input[name="motivation"]:checked', f).map((x) => x.dataset.libelleChoix).join(', '));
  };
  f.addEventListener('input', lire); f.addEventListener('change', lire);
  /* ?role=motard : le rôle est déjà choisi. */
  const role = new URLSearchParams(location.search).get('role');
  if (role) { const r = $(`input[name="role"][value="${CSS.escape(role)}"]`, f); if (r) r.checked = true; }
  lire();
  const papier = $('.ticket-papier');
  if (papier && ST) gsap.fromTo(papier, { rotate: -2.5, y: 20 }, { rotate: 1, y: -10, ease: 'none', scrollTrigger: { trigger: papier.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
  montrer(0, false);
  gsap.set(etapes[0], { clearProps: 'transform,opacity' });
}

/* ---------- Copier une adresse e-mail ---------- */
function copier() {
  $$('[data-copier]').forEach((b) => b.addEventListener('click', async () => {
    const lib = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copier); b.textContent = b.dataset.copie; } catch { const s = window.getSelection(); const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); s.removeAllRanges(); s.addRange(r); }
    setTimeout(() => { b.textContent = lib; }, 1800);
  }));
}

/* ---------- Ouverture de chaque page : les blocs [data-anime="gsap"] du premier écran ---------- */
function entree(tl, t0) {
  const sec = $('main > section');
  if (!sec) return;
  const blocs = $$('[data-anime="gsap"]', sec);
  const lignes = $$('.hero-ligne', sec);
  blocs.forEach((b) => { if (b.contains(lignes[0])) gsap.set(b, { opacity: 1 }); });
  tl.fromTo(lignes, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' }, t0);
  tl.fromTo(blocs.filter((b) => !b.querySelector('.hero-ligne')), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power2.out' }, t0 + 0.15);
}

demarrer({
  preparer() {
    if (!gsap) return;
    pluieAccueil(); ligneBlanche(); dashcam(); convoi(); portrait(); neon(); tableauDeBord(); verdict();
    viseur(); vapeur(); cb(); gps(); lecteur(); fil(); histoire(); copier();
    $$('.vapeur, .ondes').forEach((x) => x.setAttribute('data-boucle-css', ''));
  },
  /* Intro (environ 2,4 s) : gouttes sur le pare-brise, le logo s'allume, l'essuie-glace balaie l'écran et
     découvre la page, le titre monte derrière lui. */
  jouer() {
    if (!gsap) return null;
    const panneau = $('[data-ouverture]'), balai = $('.balai'), bras = $('.balai span');
    const dessinePluie = pluie($('.ouverture-pluie'), { densite: 130, vitesse: 1.2 });
    let raf = 0, avant = performance.now();
    const tourner = (t) => { const dt = Math.min((t - avant) / 1000, 0.05); avant = t; dessinePluie && dessinePluie(dt); raf = requestAnimationFrame(tourner); };
    raf = requestAnimationFrame(tourner);
    const angle = { a: 180 };
    const poser = () => { panneau.style.clipPath = secteur(angle.a); bras.style.transform = `rotate(${-angle.a}deg)`; };
    const tl = gsap.timeline({ onComplete: () => { cancelAnimationFrame(raf); gsap.set(balai, { opacity: 0 }); panneau.style.removeProperty('clip-path'); } });
    tl.fromTo('.ouverture-logo', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 0.1)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, 0.3)
      .set(balai, { opacity: 1 }, 0.78)
      .call(poser, null, 0.78)
      .to(angle, { a: 0, duration: 0.9, ease: 'power2.inOut', onUpdate: poser }, 0.8)
      .set(balai, { opacity: 0 }, 1.72);
    entree(tl, 1.15);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-ligne', { yPercent: 0, y: 0 });
    gsap.set('main > section [data-anime="gsap"]', { opacity: 1, y: 0 });
    gsap.set('.balai', { opacity: 0 });
    $$('[data-effet="neon"] img').forEach((i) => gsap.set(i, { opacity: 1 }));
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    entree(tl, 0.1);
  },
});
