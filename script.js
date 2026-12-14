'use strict';
/* ------------------------------------------------------------------
   Contenu modifiable
------------------------------------------------------------------- */
const WHATSAPP = '32486866228'; // numéro qui reçoit les réservations, sans + ni espaces

const SERVICES = [
  { nom: 'Branding', img: 'chocolats', pos: '70% 50%', texte: 'Direction artistique, univers visuel, cohérence. Nous construisons une image qui vous ressemble et qui se reconnaît.' },
  { nom: 'Photo et film', img: 'grimod-chef', pos: '50% 60%', texte: 'Gastronomie, produits, automobile, portraits, lieux. Des images qui créent le désir et installent une ambiance.' },
  { nom: 'Production', img: 'photographe', pos: '50% 40%', texte: 'Idée, repérage, lumière, tournage : nous portons votre projet de la première intention au résultat final.' },
  { nom: 'Événements', img: 'evenement-bourse', pos: '60% 50%', texte: 'Inaugurations, cérémonies, rencontres. Nous sommes sur place pour raconter le moment, en photo et en vidéo.' },
];

// l, h : proportions de l'image, pour des rangées de même hauteur
const PROJETS = [
  { nom: 'Grimod Traiteur', type: 'Photo culinaire et vidéo', post: 'p/DczFrdJCNnT', rangs: [[
    ['grimod-flamme', 'Poêle flambée en cuisine', 1076, 1327], ['grimod-steak', 'Pièce de bœuf, sauce et légumes', 1087, 1315], ['grimod-asperges', 'Asperges blanches', 1019, 1322], ['grimod-dressage', 'Dressage des bouchées', 1083, 1330], ['grimod-chef', 'Le chef nappe une assiette', 1075, 1330]]] },
  { nom: 'Belgium Limousine', type: 'Film et coulisses de tournage', post: 'reel/Dc1l-qvIUPB', rangs: [[
    ['limo-photographe', 'Photographe Purple Lens en tournage', 3, 4], ['limo-jante', 'Jante de Mercedes', 3, 4], ['limo-chauffeur', 'Chauffeur descendant du véhicule', 3, 4], ['limo-accueil', 'Accueil d’un client', 3, 4]]] },
  { nom: 'Gastronomie et produits', type: 'Photographie et mise en scène', post: 'p/Dc6zSijiAG3', rangs: [
    [['assiette', 'Assiette gastronomique', 1400, 1137], ['smoothie', 'Smoothie aux fruits rouges', 1400, 1183], ['cocktail', 'Cocktail à la lavande', 1400, 1179]],
    [['chocolats', 'Coffret de chocolats Les Bijoux de Marie', 1400, 1134], ['cake', 'Cake tranché', 1400, 1134], ['confiture', 'Confiture de fraises', 1400, 1179]]] },
  { nom: 'Cover Up', type: 'Séance photo automobile', post: 'reel/DRh8wOQiFz4', rangs: [[
    ['coverup-g63', 'Mercedes G63', 1, 1], ['coverup-mannequin', 'Mannequin devant une Lamborghini', 1, 1], ['photographe', 'Photographe et mannequin sur le plateau', 1, 1]]] },
];
const LIEUX = [
  { nom: 'La Butte du Lion', type: 'Site historique, Waterloo', img: 'lion', alt: 'La Butte du Lion à Waterloo' },
  { nom: 'Belgian Beer World', type: 'Musée de la bière, Bourse de Bruxelles', img: 'biere', alt: 'Photographe Purple Lens au musée de la bière' },
  { nom: 'Muscle Mummy', type: 'Communauté sportive pour jeunes mamans, Bruxelles', img: 'muscle', alt: 'Séance de sport filmée pour Muscle Mummy' },
];
const JOURNEE = [
  [2, '7:00, sur la route vers Grimod'], [3, '8:00, arrivée et repérage des lieux'], [4, '8:15, on sort le matériel'], [5, '8:30, installation de l’espace et des angles'],
  [6, '9:00, le shooting commence'], [7, '11:30, les détails : shooter, vérifier, ajuster, recommencer'], [8, '16:30, le résultat'], [9, 'Fin, une journée de plus avec Purple Lens'], [10, 'À bientôt pour une nouvelle journée avec nous'],
];

/* ------------------------------------------------------------------
   Construction des sections
------------------------------------------------------------------- */
const $ = id => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const src = n => `assets/img/${n}.webp`;

$('volets').innerHTML = SERVICES.map(s => `<article class="volet"><img src="${src(s.img)}" alt="" loading="lazy" style="object-position:${s.pos}"><div><h3>${s.nom}</h3><p>${s.texte}</p><a class="lien" href="#reserver" data-service="${s.nom}" aria-label="Réserver : ${s.nom}">Réserver</a></div></article>`).join('');

const galerie = [];
const vignette = (n, alt, l, h, seul, titre) => {
  galerie.push({ n, alt, titre });
  return `<button type="button" data-i="${galerie.length - 1}" class="${seul ? 'seul' : ''}" style="flex:${(l / h).toFixed(3)} 1 0;aspect-ratio:${l}/${h}" aria-label="Agrandir : ${alt}"><img src="${src(n)}" alt="${alt}" loading="lazy"></button>`;
};
$('projets').innerHTML = PROJETS.map(p => `<article class="projet"><header><h3>${p.nom}</h3><span>${p.type}</span><a href="https://www.instagram.com/${p.post}/" target="_blank" rel="noopener" aria-label="${p.nom} sur Instagram">Voir sur Instagram</a></header>${p.rangs.map(r => `<div class="rang">${r.map((v, i) => vignette(...v, r.length % 2 && i === 0, p.nom)).join('')}</div>`).join('')}</article>`).join('')
  + `<div class="projet trio">${LIEUX.map(l => `<article class="projet"><div class="rang">${vignette(l.img, l.alt, 6, 5, false, l.nom)}</div><h3 style="margin-top:14px">${l.nom}</h3><span style="color:var(--doux)">${l.type}</span></article>`).join('')}</div>`;

$('pellicule').innerHTML = JOURNEE.map(([n, t]) => n === 8
  ? `<img src="assets/jour/8.webp" alt="${t}" loading="lazy">`
  : `<video src="assets/jour/${n}.mp4" poster="assets/jour/${n}.webp" muted loop playsinline preload="none" aria-label="${t}"></video>`).join('');

$('puces').innerHTML = SERVICES.map(s => `<label class="puce"><input type="checkbox" name="prestation" value="${s.nom}"><span>${s.nom}</span></label>`).join('');

/* ------------------------------------------------------------------
   Navigation, vidéos, visionneuse
------------------------------------------------------------------- */
const menu = ouvert => {
  $('entete').classList.toggle('ouvert', ouvert);
  $('burger').setAttribute('aria-expanded', ouvert);
  $('burger').setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
};
$('burger').onclick = () => menu(!$('entete').classList.contains('ouvert'));
$('menu').onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

const defile = () => {
  $('entete').classList.toggle('plein', scrollY > 40);
  if (!calme && scrollY < innerHeight * 1.2) $('bague-texte').style.transform = `rotate(${-scrollY * .12}deg)`; // la bague de mise au point suit le défilement
};
addEventListener('scroll', defile, { passive: true });
defile();

if (calme) { $('video-hero').removeAttribute('autoplay'); $('video-hero').pause(); }
else {
  const vues = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .35 });
  document.querySelectorAll('video').forEach(v => vues.observe(v));
}
const pas = s => $('pellicule').scrollBy({ left: s * ($('pellicule').firstElementChild.offsetWidth + 10), behavior: calme ? 'auto' : 'smooth' });
$('j-prec').onclick = () => pas(-1);
$('j-suiv').onclick = () => pas(1);

let courant = 0;
const montre = i => {
  courant = (i + galerie.length) % galerie.length;
  const g = galerie[courant];
  $('v-img').src = src(g.n); $('v-img').alt = g.alt;
  $('v-texte').textContent = `${g.titre} : ${g.alt}`;
};
$('projets').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { montre(+b.dataset.i); $('visionneuse').showModal(); } };
$('v-prec').onclick = () => montre(courant - 1);
$('v-suiv').onclick = () => montre(courant + 1);
$('v-fermer').onclick = () => $('visionneuse').close();
$('visionneuse').onclick = e => { if (e.target === $('visionneuse')) $('visionneuse').close(); };
$('visionneuse').onkeydown = e => { if (e.key === 'ArrowLeft') montre(courant - 1); if (e.key === 'ArrowRight') montre(courant + 1); };

/* ------------------------------------------------------------------
   Réservation : tout part sur WhatsApp
------------------------------------------------------------------- */
const form = $('formulaire');
const aujourdhui = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
$('date').min = aujourdhui();

const val = id => $(id).value.trim();
const choix = () => [...form.querySelectorAll('[name=prestation]:checked')].map(c => c.value);
const dateTexte = () => {
  if ($('flexible').checked) return 'Flexible';
  if (!val('date')) return '';
  const [a, m, j] = val('date').split('-').map(Number);
  return new Date(a, m - 1, j).toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};
const lignes = () => [
  ['Prestation', choix().join(', ') || '…', true], ['Nom', val('nom') || '…', true], ['Entreprise', val('entreprise')],
  ['Date souhaitée', dateTexte() || '…', true], ['Moment', val('moment')], ['Lieu', val('lieu')], ['Budget', val('budget')], ['E-mail', val('email')], ['Projet', val('projet')],
].filter(l => l[1]);
const message = () => ['Bonjour Purple Lens 💜', 'Je souhaite faire une réservation.', '', ...lignes().map(([k, v]) => `*${k} :* ${v}`)].join('\n');

const apercu = () => {
  const b = $('bulle');
  b.textContent = 'Bonjour Purple Lens 💜\nJe souhaite faire une réservation.\n';
  lignes().forEach(([k, v]) => { const s = document.createElement('strong'); s.textContent = k + ' : '; b.append('\n', s, v); });
  guide();
};
// Guide au-dessus du bouton : ce qui manque, puis l'invitation à cliquer
const guide = envoye => {
  const manque = [!choix().length && 'la prestation', !val('nom') && 'votre nom', !$('flexible').checked && (!val('date') || val('date') < aujourdhui()) && 'la date',
    !!val('email') && !$('email').checkValidity() && 'un e-mail valide'].filter(Boolean);
  const liste = manque.length > 1 ? manque.slice(0, -1).join(', ') + ' et ' + manque.at(-1) : manque[0];
  const texte = envoye ? 'WhatsApp est ouvert : appuyez sur Envoyer là-bas.' : manque.length ? `Encore à remplir : ${liste}.` : 'C’est prêt ! Cliquez ici pour envoyer.';
  $('envoyer').closest('.apercu').classList.toggle('pret', !manque.length && !envoye);
  if ($('guide-texte').textContent !== texte) $('guide-texte').textContent = texte;
};
const signale = (id, champ, faux) => { $(id).hidden = !faux; if (champ) champ.setAttribute('aria-invalid', faux); return faux; };
const controles = {
  prestation: () => signale('e-prestation', null, !choix().length),
  nom: () => signale('e-nom', $('nom'), !val('nom')),
  date: () => signale('e-date', $('date'), !$('flexible').checked && (!val('date') || val('date') < aujourdhui())),
  email: () => signale('e-email', $('email'), !!val('email') && !$('email').checkValidity()),
};
let tente = false;
form.addEventListener('input', () => {
  $('date').disabled = $('flexible').checked;
  apercu();
  if (tente) Object.values(controles).forEach(c => c());
});
form.addEventListener('submit', e => {
  e.preventDefault();
  tente = true;
  const faux = Object.entries(controles).filter(([, c]) => c()).map(([k]) => k);
  if (faux.length) { (faux[0] === 'prestation' ? form.querySelector('[name=prestation]') : $(faux[0])).focus(); return; }
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`;
  const f = window.open(url, '_blank');
  if (f) f.opener = null; else location.href = url; // fenêtre bloquée : on ouvre WhatsApp ici
  guide(true);
  $('suite').textContent = 'WhatsApp est ouvert avec votre demande. Appuyez sur Envoyer pour la transmettre. Rien ne s’ouvre ? Copiez le message et envoyez-le au +32\u00a0486\u00a086\u00a062\u00a028.';
});
$('copier').onclick = async () => {
  try { await navigator.clipboard.writeText(message()); $('copier').textContent = 'Message copié'; }
  catch { $('copier').textContent = 'Copie impossible, sélectionnez le texte'; }
  setTimeout(() => { $('copier').textContent = 'Copier le message'; }, 2500);
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-service]');
  if (!a) return;
  form.querySelector(`[name=prestation][value="${a.dataset.service}"]`).checked = true;
  apercu();
});
apercu();

/* Titre d'accueil et devise du pied de page : mise au point, puis surlignage.
   Le titre se joue une fois, quand l'objectif s'ouvre ; la devise à chaque arrivée à l'écran. */
let lanceTitre = () => {};
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const titre = $('titre'), devise = $('devise');
  titre.classList.add('anime');
  devise.classList.add('anime');
  const vueTitre = new IntersectionObserver(([v]) => {
    if (v.isIntersecting) { titre.classList.add('joue'); vueTitre.disconnect(); }
  });
  lanceTitre = () => { lanceTitre = () => {}; vueTitre.observe(titre); };
  new IntersectionObserver(([v]) => {
    if (v.intersectionRatio >= .6) devise.classList.add('joue');
    else if (!v.isIntersecting) devise.classList.remove('joue');
  }, { threshold: [0, .6] }).observe(devise);
}

/* ------------------------------------------------------------------
   Ouverture : un diaphragme à 9 lames fait la mise au point sur le logo,
   puis s'ouvre en grand sur le site pendant que le logo rejoint l'en-tête.
------------------------------------------------------------------- */
(() => {
  const racine = document.documentElement;
  if (!racine.classList.contains('ouverture')) return lanceTitre();
  const boite = $('loader'), toile = $('iris'), ctx = toile.getContext('2d');
  const marque = $('marque'), blanc = marque.querySelector('.m-blanc'), label = marque.querySelector('.m-label');
  const [pg, pd] = marque.querySelectorAll('.poignee');
  const LAMES = 9, FIN = 3.1, SORTIE = 2.15;
  const borne = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const doux = x => 1 - (1 - x) ** 3;
  const entreSortie = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  let debut = 0, fini = false, L, H, d, taille = 0;

  const ajuste = () => { d = Math.min(devicePixelRatio || 1, 1.75); L = innerWidth; H = innerHeight; toile.width = L * d; toile.height = H * d; };
  const termine = () => {
    if (fini) return;
    fini = true; racine.classList.remove('ouverture'); boite.remove(); removeEventListener('resize', ajuste); lanceTitre();
  };

  function dessine(t) {
    const cx = L / 2, cy = H / 2, base = Math.min(L * .42, H * .37), diag = Math.hypot(L, H) / 2;
    const sortie = entreSortie(borne(t, SORTIE, FIN));
    const R = base * (.9 + .1 * doux(borne(t, 0, .8))) + sortie * diag * 1.5;      // rayon de l'objectif
    const ouv = doux(borne(t, .15, 1.2));
    const pince = Math.sin(Math.PI * borne(t, 1.78, SORTIE + .12)) * .16;          // léger resserrement avant l'ouverture
    const r = base * (.015 + .8 * ouv - pince) + sortie * diag * 1.3;              // ouverture du diaphragme
    const tourne = -1.5 + 1.25 * ouv + sortie * .9;

    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#10051a'; ctx.fillRect(0, 0, L, H);
    ctx.save(); ctx.translate(cx, cy);

    // halo autour de l'objectif
    let g = ctx.createRadialGradient(0, 0, R * .8, 0, 0, R * 2.1);
    g.addColorStop(0, 'rgba(98,38,176,.5)'); g.addColorStop(1, 'rgba(98,38,176,0)');
    ctx.fillStyle = g; ctx.fillRect(-cx, -cy, L, H);

    // fût de l'objectif et graduations de la bague
    const fut = R * 1.2;
    ctx.beginPath(); ctx.arc(0, 0, fut, 0, 7); ctx.fillStyle = '#0c0313'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#6d3fb0'; ctx.stroke();
    const bague = (1 - doux(borne(t, 0, 1.35))) * 2.2 - sortie * .8;
    ctx.save(); ctx.rotate(bague);
    for (let i = 0; i < 72; i++) {
      const a = i / 72 * Math.PI * 2, long = i % 6 === 0, vu = borne(t, i * .006, i * .006 + .25);
      ctx.globalAlpha = vu * (long ? 1 : .5); ctx.strokeStyle = long ? '#fff' : '#b892ef'; ctx.lineWidth = long ? 2.5 : 1.25;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 1.07, Math.sin(a) * R * 1.07); ctx.lineTo(Math.cos(a) * R * (long ? 1.15 : 1.115), Math.sin(a) * R * (long ? 1.15 : 1.115)); ctx.stroke();
    }
    ctx.restore(); ctx.globalAlpha = 1;

    // lames : chacune est le secteur compris entre deux arêtes de l'ouverture
    const pas = Math.PI * 2 / LAMES, S = [];
    for (let i = 0; i < LAMES; i++) S.push([Math.cos(tourne + i * pas) * r, Math.sin(tourne + i * pas) * r]);
    const dir = i => { const a = S[i % LAMES], b = S[(i + 1) % LAMES], x = b[0] - a[0], y = b[1] - a[1], n = Math.hypot(x, y) || 1; return [x / n, y / n]; };
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#1b0a2b'; ctx.fillRect(-R, -R, R * 2, R * 2);
    const loin = R * 3;
    for (let i = 0; i < LAMES; i++) {
      const p = S[(i + 1) % LAMES], a = dir(i), b = dir(i + 1);
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + a[0] * loin, p[1] + a[1] * loin); ctx.lineTo(p[0] + m[0] * loin * 1.3, p[1] + m[1] * loin * 1.3); ctx.lineTo(p[0] + b[0] * loin, p[1] + b[1] * loin); ctx.closePath();
      const px = -b[1], py = b[0], lum = .5 + .5 * Math.cos(Math.atan2(m[1], m[0]) + 2.2); // lumière venant du haut à gauche
      g = ctx.createLinearGradient(p[0], p[1], p[0] - px * R * .75, p[1] - py * R * .75);
      g.addColorStop(0, `rgb(${46 + 54 * lum},${20 + 30 * lum},${74 + 92 * lum})`); g.addColorStop(1, '#190828');
      ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + b[0] * loin, p[1] + b[1] * loin);
      ctx.strokeStyle = `rgba(196,158,255,${.25 + .5 * lum})`; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();

    // l'ouverture : d'abord le verre violet, puis le site
    ctx.beginPath(); S.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    const verre = 1 - borne(t, SORTIE + .12, SORTIE + .5);
    if (verre > 0) {
      ctx.globalAlpha = verre;
      g = ctx.createRadialGradient(0, 0, 0, 0, 0, base * .95);
      g.addColorStop(0, '#6a2bbb'); g.addColorStop(.55, '#3b1668'); g.addColorStop(1, '#180822');
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.clip(); // reflets du verre, qui glissent avec la mise au point
      const gl = doux(borne(t, .2, 1.7));
      [[-.3, -.42, .3, .34], [.36, .42, .15, .3], [.22, .27, .07, .4]].forEach(([x, y, s, o], i) => {
        const X = base * (x + (gl - 1) * (i ? -.35 : .35)), Y = base * y, q = ctx.createRadialGradient(X, Y, 0, X, Y, base * s);
        q.addColorStop(0, i ? `rgba(190,130,255,${o})` : `rgba(255,255,255,${o})`); q.addColorStop(1, 'rgba(190,130,255,0)');
        ctx.fillStyle = q; ctx.fillRect(-R, -R, R * 2, R * 2);
      });
      ctx.restore();
    }
    ctx.restore();
  }

  function logo(t) {
    // mise au point : flou, dépassement, net
    const f = borne(t, .4, 1.2), net = Math.abs(Math.cos(f * Math.PI * 1.5)) * (1 - f) ** 1.1;
    blanc.style.opacity = borne(t, .4, .75);
    blanc.style.filter = net > .01 ? `blur(${(net * 22).toFixed(2)}px)` : 'none';
    blanc.style.transform = `scale(${1 + net * .16})`;
    // surlignage blanc, comme une sélection de texte
    const s = entreSortie(borne(t, 1.25, 1.72));
    label.style.clipPath = `inset(0 ${100 - s * 100}% 0 0)`;
    const aff = borne(t, 1.16, 1.26) * (1 - borne(t, SORTIE, SORTIE + .15));
    pg.style.opacity = pd.style.opacity = aff; pd.style.left = `calc(${s * 100}% - 1px)`;
    // le logo rejoint l'en-tête
    const v = entreSortie(borne(t, SORTIE, FIN - .12));
    if (v > 0) {
      const c = $('logo-entete').getBoundingClientRect();
      taille = taille || marque.offsetWidth;
      const h0 = marque.offsetHeight, x0 = (L - taille) / 2, y0 = (H - h0) / 2, k = 1 + (c.width / taille - 1) * v;
      marque.style.left = marque.style.top = '0';
      marque.style.transform = `translate(${x0 + (c.left - x0) * v}px,${y0 + (c.top - y0) * v}px) scale(${k})`;
    }
  }

  const image = ms => {
    if (fini) return;
    debut = debut || ms;
    const t = (ms - debut) / 1000;
    if (t >= FIN) return termine();
    dessine(t); logo(t);
    if (t >= SORTIE + .5) lanceTitre();     // l'objectif laisse voir le site
    requestAnimationFrame(image);
  };
  addEventListener('resize', ajuste);
  boite.onclick = termine;                 // un clic passe l'ouverture
  ajuste(); dessine(0);
  const pret = Promise.all([...marque.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
  Promise.race([pret, new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(image));
  setTimeout(termine, 6000);               // sécurité : le site s'affiche toujours
})();
