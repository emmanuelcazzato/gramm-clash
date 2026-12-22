// Gramm'Clash 3D : règles du combat, commandes, ordinateur, mise en scène.
{
  const $ = i => document.getElementById(i), S = Stage, SND = Sound.S, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), rint = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[rint(0, a.length - 1)];
  // une attaque rapide vaut 11 points, une lourde (avec la preuve) 19, quelle que soit la longueur du mot
  const FORCE = [11, 19];
  const KEYS = [{ op: ['KeyA', 'KeyS', 'KeyD', 'KeyF'], pf: ['KeyQ', 'KeyW', 'KeyE'], go: ['Space'], m0: 'Digit1', m1: 'Digit2', pw: 'Digit3', pr: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyX', 'KeyC', 'KeyV', 'KeyT'] },
    { op: ['KeyH', 'KeyJ', 'KeyK', 'KeyL'], pf: ['KeyU', 'KeyI', 'KeyO'], go: ['Enter', 'NumpadEnter'], m0: 'Digit8', m1: 'Digit9', pw: 'Digit0', pr: ['KeyH', 'KeyJ', 'KeyK', 'KeyL', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'KeyB', 'KeyN', 'KeyM', 'Comma'] }];
  const lab = c => ({ Space: 'Espace', Enter: 'Entrée' }[c] || c.replace(/Key|Digit/, '').replace('Comma', ','));
  // personnages : répliques reprises de Gramm'Clash ou inventées pour le jeu ; on se moque de l'erreur, jamais de l'élève
  const CH = {
    cyrano: { nm: 'Cyrano', sh: 'Cyrano', pw: ['Tirade', 'Une rafale de mots, impossible à parer'], say: { miss: ['Un participe sans accord ? Voilà qui manque cruellement de panache.', 'C’est un roc ! C’est un pic ! C’est… une faute.'], intro: 'Ma plume vaut bien une épée, et elle accorde mieux.', score: ['Touché ! Et avec élégance, s’il vous plaît.', 'À la fin de l’envoi, je touche.'], hit: ['Bel accord. Mon nez s’incline.', 'Touché. Et je le dis en alexandrins, d’ordinaire.'], ko: 'Je tombe, mais avec panache.' } },
    quasimodo: { nm: 'Quasimodo', sh: 'Quasimodo', pw: ['Onde de cloche', 'Sa cloche étourdit l’adversaire quelques secondes'], say: { miss: ['Ce participe a sonné faux : tout Paris l’a entendu.', 'Un accord oublié ? Je le sonne à toute volée.'], intro: 'Mes cloches n’attendent qu’un participe mal accordé.', score: ['Dong ! Les cloches sonnent juste, l’accord aussi.', 'Notre-Dame approuve. Les gargouilles aussi, pour une fois.'], hit: ['Même sourd comme un bourdon, j’ai entendu que c’était juste.', 'Bien sonné. Je n’aurais pas tiré la corde mieux.'], ko: 'La cloche se tait. Pour ce soir.' } },
    esmeralda: { nm: 'Esmeralda', sh: 'Esmeralda', pw: ['Danse de Djali', 'La danse lui rend 25 points de vie'], say: { miss: ['Djali, une chèvre, l’avait vue avant tout le monde.', 'Cette phrase a fait un faux pas. Devant tout le parvis.'], intro: 'Djali compte les fautes. Du bout du sabot.', score: ['Djali applaudit des sabots.', 'La danse était juste, l’accord aussi.'], hit: ['Joli pas. Djali en redemande.', 'Tu as trouvé le rythme de la phrase.'], ko: 'La musique s’arrête. Djali boude déjà.' } },
    lupin: { nm: 'Arsène Lupin', sh: 'Lupin', pw: ['Carte de visite', 'Il vole 12 points de vie à l’adversaire'], say: { miss: ['Je vole des diamants, pas des accords. Celui-là s’est perdu tout seul.', 'L’énigme était simple. Le coupable aussi.'], intro: 'Je vole les bijoux, jamais les accords.', score: ['Affaire classée. Signé : A. L.', 'Le coupable était un homophone. Comme souvent.'], hit: ['Bien vu. Même moi, je n’aurais pas mieux démasqué.', 'Bravo, détective. Je vous laisse ma carte.'], ko: 'Je disparais. Vérifiez vos poches.' } },
    gavroche: { nm: 'Gavroche', sh: 'Gavroche', pw: ['Barricade', 'Le prochain coup adverse sera bloqué'], say: { miss: ['Ce verbe court plus vite que sa terminaison.', 'Hé ! La faute, elle s’est vue depuis la barricade.'], intro: 'Hé ! Ma casquette est trop grande, pas mes fautes.', score: ['Trop facile ! Tiens, attrape.', 'Livré à domicile, et sans une faute.'], hit: ['Oh, celle-là, je l’avais pas vue venir.', 'Bien envoyé, citoyen !'], ko: 'Je suis tombé par terre… la suite, tu la connais.' } },
    tartuffe: { nm: 'Tartuffe', sh: 'Tartuffe', pw: ['Bas les masques', 'Trois coups, et la moitié de la jauge adverse s’envole'], say: { miss: ['Cachez cette faute que je ne saurais voir.', 'Cet homophone portait un masque. Mal cousu.'], intro: 'Le Ciel m’inspire. L’orthographe aussi, par chance.', score: ['Cet homophone portait un masque. Moi aussi, mais mieux cousu.', 'Le Ciel m’a soufflé la réponse. Avec l’accent.'], hit: ['Mon masque tombe, votre règle tient. Quelle humiliation pieuse.', 'Démasqué ? Moi ? … Bon, d’accord.'], ko: 'Je me retire. En toute humilité, bien sûr.' } } };
  const IDS = Object.keys(CH);
  const LV = [{ t: [22, 30], err: .2, par: .3, pt: [3, 5], max: 14 }, { t: [14, 20], err: .1, par: .5, pt: [2.4, 4], max: 11 }, { t: [9, 13], err: .05, par: .7, pt: [1.8, 3.2], max: 8 }];
  const cfg = { lv: 0, th: 2, mute: false, c: ['cyrano', 'quasimodo'] };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem('grammclash3d') || '{}')); } catch (e) {}
  if (!Array.isArray(cfg.c) || cfg.c.length !== 2 || cfg.c.some(x => !CH[x]) || cfg.c[0] === cfg.c[1]) cfg.c = ['cyrano', 'quasimodo'];
  const C = i => CH[cfg.c[i]];
  const save = () => { try { localStorage.setItem('grammclash3d', JSON.stringify({ ...cfg, c: cfg.keep || cfg.c, keep: undefined, nth: undefined })); } catch (e) {} };
  let G = null, clock = 0, q = [], freeze = 0;
  const later = (t, fn) => q.push({ t: clock + t, fn });
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), nb = t => t.replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  const shuf = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = rint(0, k); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const fill = (q, w, tag = 'u') => nb(esc(q.s)).replace('___', () => `<${tag}>${w ? esc(w) : '&nbsp;…&nbsp;'}</${tag}>`);
  const big = q => q.t === 'p' ? q.e.length : 0;
  const human = i => G.net ? i === G.net.me : i === 0 || !G.solo, KY = i => KEYS[G.net ? 0 : i];

  // ------------------------------------------------------------ affichage
  function banner(t, sub = '', sec = 1.1, low = false) { const b = $('ban'); b.hidden = false; b.className = low ? 'lo' : ''; b.style.bottom = low && $('dock').classList.contains('off') ? '10vh' : ''; b.textContent = t; if (sub) { const s = document.createElement('small'); s.textContent = sub; b.append(s); } void b.offsetWidth; b.classList.add('in'); const id = banner.id = {}; later(sec, () => { if (banner.id === id) b.hidden = true; }); }
  function popup(txt, i, color, dy = 0, dx = null) { const F = S.fighters[i], p = S.project(F.x, 2.6 + dy), d = document.createElement('div'); d.className = 'dmg'; d.textContent = txt; d.style.cssText = `left:${clamp(p.x + (dx == null ? rnd(-90, 90) : dx), 50, innerWidth - 50)}px;top:${Math.max(p.y, $('hud').getBoundingClientRect().bottom + 44)}px;white-space:nowrap;color:${color}`; $('fx').append(d); { const w = d.offsetWidth / 2 + 8; d.style.left = clamp(parseFloat(d.style.left), w, innerWidth - w) + 'px'; } setTimeout(() => d.remove(), 950); }
  function say(i, txt, sec = 2.4, w = 0) { if (!G) return; const o = G.bub[i]; if (o) o.remove(); if (innerWidth < 700 && G.bub[1 - i]) { G.bub[1 - i].remove(); G.bub[1 - i] = null; } const b = document.createElement('div'); b.className = 'bub' + (w > 1 ? ' w' + w : ''); const live = C(i).live; b.textContent = live ? txt : nb('« ' + txt + ' »'); if (live) { b.classList.add('sys'); const t = document.createElement('small'); t.textContent = 'Annonce du jeu'; b.prepend(t); } $('fx').append(b); G.bub[i] = b; S.fighters[i].talk = live ? 0 : Math.min(sec, 1.8); later(sec, () => { b.remove(); if (G && G.bub[i] === b) G.bub[i] = null; }); }
  function flash(c, a) { const f = $('fl'); f.style.background = c; f.animate([{ opacity: a }, { opacity: 0 }], { duration: 260 }); }
  function cine(on) { document.querySelectorAll('.cine').forEach(c => { c.style.transform = on ? 'none' : ''; }); }
  function bars() { for (const i of [0, 1]) { const P = G.P[i], h = $('h' + i); h.querySelectorAll('.bar i').forEach(e => { e.style.transform = `scaleX(${P.hp / 100})`; }); h.classList.toggle('low', P.hp <= 30); h.querySelector('.gz i').style.transform = `scaleX(${P.gz / 100})`; h.querySelector('small').textContent = G.net ? G.net.names[i] : G.solo ? (i ? 'Ordinateur' : 'Toi') : 'Joueur ' + (i + 1); }
    for (const i of [0, 1]) { const w = wl(i), e = document.querySelector('#h' + i + ' .lg'); e.className = 'lg z' + w; e.innerHTML = `Langue : <b>${LANGUE.niveaux[w]}</b> <i>${'▮'.repeat(w)}<s>${'▮'.repeat(4 - w)}</s></i>`; }
    const m = Math.min(G.P[0].hp, G.P[1].hp), l = m <= 25 ? 3 : m <= 50 ? 2 : m <= 80 ? 1 : 0; Sound.level(l); S.setHeat(l / 3); }
  // le mot que l'élève est en train d'écrire : radical + terminaisons choisies, ou homophone choisi
  const root2 = (q, e, s) => q.r + (e ? 'e' : '') + (s && !(q.r.endsWith('s') && !e) ? 's' : '');
  const word = P => { const q = P.q; if (!q) return ''; if (q.t === 'h') return P.sel < 0 ? '' : P.o[P.sel]; return P.inv || P.fe || P.pl ? root2(q, P.fe, P.pl) : ''; };
  const RULE = { etre: 'Accord avec le sujet (auxiliaire être)', avant: 'Le COD est placé avant : accord', apres: 'Le COD est placé après : pas d’accord', sanscod: 'Il n’y a pas de COD : pas d’accord', adj: 'Sans auxiliaire : comme un adjectif', pron: 'Verbe en « se » sans COD après : accord avec le sujet' };
  // preuves fausses à coup sûr : on écarte celles qui pourraient se défendre
  const NOT = { etre: ['avant', 'apres', 'adj'], avant: ['etre', 'apres', 'sanscod'], apres: ['avant', 'etre', 'sanscod'], sanscod: ['etre', 'avant', 'apres'], adj: ['avant', 'apres', 'etre'], pron: ['apres', 'adj', 'sanscod'] };
  const proofs = q => q.t === 'h' ? q.p && shuf(q.p.map((t, k) => ({ t, ok: !k }))) : RULE[q.k] && shuf([{ t: RULE[q.k], ok: true }, ...shuf(NOT[q.k]).slice(0, 2).map(k => ({ t: RULE[k], ok: false }))]);
  // la caméra laisse la place aux pupitres ; à deux sur un téléphone, chacun a le sien, tête-bêche
  let face = false;
  function layout() { face = !!G && !G.solo && !G.net && innerWidth / innerHeight < .8; document.body.classList.toggle('face', face); }
  function frame() { const off = $('dock').classList.contains('off'), a = off ? 0 : ($('p0') || $('p1') || $('dock')).offsetHeight / innerHeight, b = off || !face ? 0 : $('p1').offsetHeight / innerHeight; const h = $('hud').offsetHeight / innerHeight * 1.25; S.lift(face ? a - b - h : Math.max(0, a - h), a + b); }
  // Langue : elle dérape avec les points de vie perdus et les erreurs (soutenue → full wesh)
  const wl = i => { const P = G.P[i]; return clamp(Math.floor((100 - P.hp + 12 * P.err) / 20), 0, 4); };
  const wesh = (i, sec = 4.6) => { const w = wl(i); say(i, pick(LANGUE.dit['w' + w]), sec, w); };
  // celui qui mène porte les lauriers, celui qui est loin derrière le bonnet d'âne (dessins d'origine)
  const pose = i => { const d = G.P[i].hp - G.P[1 - i].hp; return d >= 15 ? 'victoire' : d <= -40 ? 'defaite' : 'repos'; };
  const coach = q => LANGUE.coachs[q.t];
  // l'explication après une bonne réponse : l'écrivain applaudit et rappelle la règle
  function bravo(q, sec, i) { document.querySelectorAll('#ok').forEach(e => e.remove()); const c = coach(q), d = document.createElement('div'); d.id = 'ok'; if ($('dock').classList.contains('off')) d.style.bottom = '9vh'; d.innerHTML = `<img src="assets/${c.id}-bravo.webp" alt=""><div><small>${c.nm} : « ${esc(pick(c.ok))} »</small><div class="fam">${esc(q.g)}</div><p>${nb(esc(q.x))}</p></div>`; if (face) d.className = i ? 'up' : 'dn'; $('fx').append(d); later(sec, () => d.remove()); }
  const TH = ['Participe passé', 'Homophones'];
  const pv = q => q.t === 'h' ? q.p && q.p[0] : RULE[q.k];
  function panel(i) {
    const P = G.P[i], e = $('p' + i); if (!e) return; const K = KY(i), R = P.par, q = P.q, w = word(P), kb = c => `<kbd>${lab(c)}</kbd>`;
    e.classList.toggle('lock', G.ph !== 'play' && !R || P.bound > 0 || !!P.pend); let h;
    if (R) { const n = R.res; h = `<div class="pr ${n}"><p><span class="fam">${n === 'ok' ? (R.auto ? 'Bloqué !' : R.perfect ? 'Renvoyé !' : 'Paré !') : n ? 'Raté !' : 'Pare le coup !'}</span><span>${n ? (R.bad < 0 ? 'Il n’y avait aucune faute.' : `Il fallait écrire « ${esc(R.q.g)} ».`) : 'Touche le mot fautif, s’il y en a un.'}</span></p>
      <div class="wd">${R.w.map((t, k) => `<button data-pr="${k}"${n && k === R.bad ? ' class="bad"' : ''}>${nb(esc(t))}${kb(K.pr[k])}</button>`).join('')}</div><button class="no" data-pr="-1">Aucune faute ${kb(K.go[0])}</button><div class="tm"><i></i></div></div>`; }
    else if (P.rule) h = `<div class="rule"><div class="co"><img src="assets/${coach(P.rule.q).id}-erreur.webp" alt=""><q><b>${coach(P.rule.q).nm}</b>« ${esc(P.rule.c)} »</q></div><h3>${P.rule.t}</h3><p class="sent">${fill(P.rule.q, P.rule.q.g)}</p><p class="x">${nb(esc(P.rule.q.x))}</p>${pv(P.rule.q) ? `<p class="pv">La preuve : ${nb(esc(pv(P.rule.q)))}</p>` : ''}${G.solo ? '<p class="pz">⏸ Combat en pause pendant que tu lis.</p>' : ''}<button class="go" data-ok>J’ai compris ${kb(K.go[0])}</button></div>`;
    else h = `<div class="top"><span class="tg">${P.back ? 'On y revient · ' : ''}${TH[q.t === 'p' ? 0 : 1]}</span><div class="act">
      <button data-m="0" aria-pressed="${!P.hv}">Rapide ${kb(K.m0)}</button><button data-m="1" aria-pressed="${!!P.hv}" ${P.pf ? '' : 'disabled'}>Lourd ${kb(K.m1)}</button>
      <button class="pw" data-pw ${P.gz < 100 ? 'disabled' : ''}>${C(i).pw[0]}<br>${P.gz < 100 ? P.gz + ' %' : 'Prêt !'} ${kb(K.pw)}</button></div></div><div class="bd"><p class="sent">${fill(q, w || (q.t === 'p' ? q.r + '…' : ''))}</p>` +
      (q.t === 'p' ? `<div class="op"><button data-o="0" aria-pressed="${!!P.fe}"><big>E</big><small>féminin</small>${kb(K.op[0])}</button><button data-o="1" aria-pressed="${!!P.pl}"><big>S</big><small>pluriel</small>${kb(K.op[1])}</button><button data-o="2" aria-pressed="${!!P.inv}"><small>Rien à ajouter</small>${kb(K.op[2])}</button></div>`
        : `<div class="op" style="--n:${P.o.length > 3 ? 4 : P.o.length}">${P.o.map((o, k) => `<button data-o="${k}" aria-pressed="${P.sel === k}">${esc(o)}${kb(K.op[k])}</button>`).join('')}</div>`) +
      (P.hv ? `<p class="pq">Ta preuve ?</p><div class="op pf" style="--n:${P.pf.length}">${P.pf.map((o, k) => `<button data-f="${k}" aria-pressed="${P.pv === k}">${nb(esc(o.t))}${kb(K.pf[k])}</button>`).join('')}</div>` : '') +
      `<button class="go" data-go ${w && (!P.hv || P.pv >= 0) ? '' : 'disabled'}>Frappe${kb(K.go[0])}</button></div>`;
    e.innerHTML = h; const y = document.documentElement.style; y.setProperty('--dk', ($('p0') || e).offsetHeight + 'px'); y.setProperty('--d1', face && $('p1') ? $('p1').offsetHeight + 'px' : '0px'); frame();
  }
  const panels = () => { panel(0); panel(1); };

  // ------------------------------------------------------------ règles
  const theme = () => G && G.net ? cfg.nth : cfg.th, pool = () => { const t = theme(); return BANK.map((q, k) => k).filter(k => t === 0 ? BANK[k].t === 'p' : t === 1 ? BANK[k].t === 'h' : true); };
  // après une erreur, la même règle revient deux questions plus tard dans une autre phrase
  function newQ(P) {
    P.due.forEach(d => d.n--); const d = P.due.find(d => d.n <= 0); let a = pool().filter(k => !P.seen.includes(k)); if (a.length < 6) { P.seen = P.seen.slice(-12); a = pool().filter(k => !P.seen.includes(k)); }
    P.back = 0; if (d) { P.due = P.due.filter(x => x !== d); const b = a.filter(k => BANK[k].k === d.k); if (b.length) { a = b; P.back = 1; } } else if (theme() === 2) { const t = P.lt === 'p' ? 'h' : 'p', b = a.filter(k => BANK[k].t === t); if (b.length) a = b; }
    P.id = pick(a); P.seen.push(P.id); const q = P.q = BANK[P.id]; P.lt = q.t; P.o = q.t === 'h' ? shuf(q.o) : null; P.pf = proofs(q); clearSel(P); if (!P.pf) P.hv = 0;
  }
  function clearSel(P) { P.sel = P.pv = -1; P.fe = P.pl = P.inv = 0; }
  const shown = i => { const P = G.P[i]; S.setWord(i, P.rule ? '' : word(P), P.q && P.q.t === 'p' ? (P.fe ? 1 : 0) + (P.pl ? 1 : 0) : 0); };
  function start(solo, gift = [], net = null) {
    Sound.init(); SND.ui(); q = []; clearFx();
    document.querySelectorAll('.hp .nm span').forEach((e, i) => { e.textContent = innerWidth < 600 ? C(i).sh : C(i).nm; });
    G = { solo, net, inbox: [], ph: 'wait', bub: [], P: [0, 1].map(() => ({ hp: 100, gz: 0, hv: 0, err: 0, due: [], seen: [], rule: null, stun: 0, bound: 0, guard: 0, boost: 0, msg: '', par: null, miss: [], ok: 0, pared: 0, best: 0, t0: 0, ai: 0 })) };
    G.P.forEach((P, i) => { newQ(P); if (gift[i]) P.gz = 25; });
    $('menu').hidden = $('end').hidden = $('online').hidden = true; $('hud').hidden = false; $('dock').className = 'off ' + (solo || net ? 'solo' : 'duo'); $('dock').innerHTML = [0, 1].filter(human).map(i => `<div class="pn p${i}" id="p${i}"></div>`).join('');
    for (const i of [0, 1]) { S.setPose(i, 'repos'); Object.assign(S.fighters[i], { dashT: 0, bendT: 0, tiltT: 0, stun: 0 }); S.setWord(i, ''); S.showWord(i, false); }
    layout(); bars(); panels(); Sound.play(true); cine(true);
    const D = 1; S.shot('close', 0, 2.6); later(.35 * D, () => say(0, C(0).say.intro, 3 * D)); later(3.4 * D, () => { S.shot('close', 1, 3.2); say(1, C(1).say.intro, 3 * D); });
    later(6.5 * D, () => { S.shot('base', 0, 4); cine(false); banner('Combat !', '', .9); SND.power(); S.shake(.5); }); later(7.1 * D, play);
  }
  function play() { G.ph = 'play'; S.setWorld(1); cine(false); $('dock').classList.remove('off'); S.shot('base', 0, 3.2); for (const i of [0, 1]) { S.setPose(i, pose(i)); Object.assign(S.fighters[i], { dashT: 0, bendT: 0, tiltT: 0 }); shown(i); S.showWord(i, true); } if (G.solo && !G.P[1].ai) planAI(); panels(); if (G.net) drain(); }
  const can = i => G && G.ph === 'play' && (human(i) || G.solo) && !G.P[i].pend && !G.P[i].rule && G.P[i].bound <= 0;
  function option(i, k) { if (!can(i)) return; const P = G.P[i]; if (P.q.t === 'p') { if (k > 2) return; if (k === 0) { P.fe = +!P.fe; P.inv = 0; } if (k === 1) { P.pl = +!P.pl; P.inv = 0; } if (k === 2) { P.inv = +!P.inv; P.fe = P.pl = 0; } } else { if (k >= P.o.length) return; P.sel = k; } SND.toggle(1); shown(i); panel(i); wordOut(i); }
  function proof(i, k) { if (!can(i) || !G.P[i].hv || k >= G.P[i].pf.length) return; G.P[i].pv = k; SND.toggle(1); panel(i); }
  function mode(i, h) { if (!can(i) || +G.P[i].hv === h || !G.P[i].pf) return; G.P[i].hv = h; G.P[i].pv = -1; SND.ui(); panel(i); }
  function wrong(i, q, g, t) { const P = G.P[i]; P.miss.push([q, g]); P.due.push({ k: q.k, n: 2 }); P.rule = { q, t, at: clock, c: pick(coach(q).err) }; }
  function fire(i) {
    if (!can(i)) return; const P = G.P[i], w = word(P), q = P.q; if (!w || (P.hv && P.pv < 0)) return;
    const okW = w === q.g, okP = !P.hv || P.pf[P.pv].ok;
    if (!okW || !okP) { S.fighters[i].stun = 1.1; S.fighters[i].vsq = -2; SND.err(); oops(i); if (G.net) Net.send({ t: 'err' }); if (human(i)) { wrong(i, q, okW ? '' : w, okW ? 'Bon mot, mais ce n’est pas la bonne preuve' : `« ${esc(w)} » ne convient pas ici`); const f = $('p' + i); f.classList.remove('err'); void f.offsetWidth; f.classList.add('err'); } newQ(P); S.setWord(i, ''); wordOut(i); panel(i); return; }
    act(i, { k: 'atk', q: P.id, h: +!!P.hv });
  }
  function oops(i) { G.P[i].err++; bars(); wesh(i); later(innerWidth < 700 ? 2.6 : 1.4, () => { if (G && G.ph === 'play') say(1 - i, pick(C(1 - i).say.miss), 4.4); }); }
  function gotIt(i) { const P = G && G.P[i]; if (!P || !P.rule || P.par || G.ph !== 'play' || clock - P.rule.at < .6) return; P.rule = null; SND.ui(); shown(i); panel(i); }

  // ------------------------------------------------------------ en ligne
  // Chacun voit son propre coup partir tout de suite. La parade est jugée sur l'appareil de celui qui pare.
  // Si les deux frappent en même temps, l'hôte passe d'abord et le coup de l'invité part juste après.
  function act(i, a) { if (G.net) { G.net.mine = { ok: G.net.host, snap: G.P.map(p => ({ hp: p.hp, gz: p.gz, bound: p.bound, guard: p.guard, boost: p.boost, ok: p.ok })) }; Net.send({ t: 'act', i, ...a }); } run(i, a); }
  function run(i, a) { const P = G.P[i]; P.pend = false; if (a.k === 'pw') { doPower(i); return; } P.ok++; attack(i, BANK[a.q], a.h); }
  function rollback() { q = []; clearFx(); G.A = null; G.early = null; G.P.forEach((p, i) => { Object.assign(p, G.net.mine.snap[i]); p.par = null; }); for (const i of [0, 1]) { S.setPose(i, 'repos'); Object.assign(S.fighters[i], { dashT: 0, bendT: 0, tiltT: 0 }); } G.net.mine = null; G.P[1].pend = true; bars(); }
  let wT = 0; function wordOut(i) { if (!G.net || wT || !human(i)) return; wT = setTimeout(() => { wT = 0; if (G && G.net && G.ph === 'play') { const P = G.P[G.net.me]; Net.send({ t: 'w', w: P.rule ? '' : word(P) }); } }, 140); }
  function drain() { while (G && G.ph === 'play' && G.inbox.length) { const a = G.inbox.shift(); if (G.net.host) Net.send({ t: 'act', i: 1, ...a, echo: 1 }); run(a.i, a); } }
  function okAct(m) { const a = { k: m.k === 'pw' ? 'pw' : 'atk', i: G.net.host ? 1 : m.i === 1 ? 1 : 0, q: clamp(m.q | 0, 0, BANK.length - 1), h: m.h ? 1 : 0 }; return a; }
  function netMsg(m) {
    if (m.t === 'act' && G && G.net && G.ph !== 'end') { const a = okAct(m), N = G.net;
      if (N.host) { if (G.ph === 'play') { Net.send({ t: 'ok' }); run(1, a); } else G.inbox.push(a); return; }
      if (a.i === 1) { if (N.mine) { N.mine.ok = true; return; } } else if (N.mine && !N.mine.ok) { rollback(); run(0, a); return; }
      if (G.ph === 'play') run(a.i, a); else G.inbox.push(a); }
    else if (m.t === 'ok' && G && G.net && G.net.mine) G.net.mine.ok = true;
    else if (m.t === 'res' && G && G.net) { if (G.net.mine) G.net.mine.ok = true; const r = { res: m.res === 'ok' ? 'ok' : 'ko', perfect: !!m.perfect, auto: m.auto ? 1 : 0 }; if (G.ph === 'par' && G.A && !human(G.A.d)) { Object.assign(G.P[G.A.d].par, r); G.A.resolve(G.P[G.A.d].par); } else G.early = r; }
    else if (m.t === 'w' && G && G.net && G.ph === 'play') S.setWord(1 - G.net.me, String(m.w || '').replace(/[^\p{L}’'-]/gu, ''));
    else if (m.t === 'err' && G && G.net) { const F = S.fighters[1 - G.net.me]; F.stun = 1.1; F.vsq = -2; if (G.ph === 'play') oops(1 - G.net.me); else { G.P[1 - G.net.me].err++; bars(); } }
    else Online.msg(m);
  }
  function settle(d, R) { if (G.net && human(d)) Net.send({ t: 'res', res: R.res, perfect: R.perfect, auto: R.auto }); G.A.resolve(R); }
  // parade : une phrase à relire, fautive deux fois sur trois
  function parQ(P) {
    let a = pool().filter(k => !P.seen.includes(k)); if (a.length < 6) a = pool(); const bad = Math.random() < .66, b = bad ? a.filter(k => BANK[k].w) : a, id = pick(b.length ? b : a), q = BANK[id], f = bad && q.w; P.seen.push(id);
    const w = nb(q.s).split(' '), at = w.findIndex(t => t.includes('___')), put = f ? q.w : q.g; w[at] = w[at].replace('___', put);
    return { q, w, bad: f ? at : -1, put, t: 0, max: G.solo ? LV[cfg.lv].max : 12, res: '' };
  }

  function attack(i, Q, heavy) {
    const P = G.P[i], d = 1 - i, D = G.P[d], F = S.fighters[i], E = S.fighters[d], bubs = G.bub;
    G.ph = 'atk'; bubs.forEach(b => b && b.remove()); panels(); S.showWord(d, false); cine(true); if (human(d)) $('dock').classList.remove('off'); else $('dock').classList.add('off');
    // 1. élan
    S.shot('attack', i, 7); F.bendT = -.32; F.vsq = -2.6; F.aura = .8; SND.charge(); S.light(S.V3(F.x, 3.6, 1), S.PLAYER[i], 3, .6);
    const sh = S.launch(i, Q.g, big(Q), heavy); S.showWord(i, false);
    // les lettres de l'accord portent 60 % de la force
    { const tot = FORCE[+!!heavy], b = big(Q), n = sh.length; let left = tot; sh.forEach((s, k) => { const w = k === n - 1 ? left : Math.round(s.big ? tot * .6 / b : b ? tot * .4 / (n - b) : tot / n); s.w = Math.min(w, left); left -= s.w; }); }
    let u = 0; const A = G.A = { i, d, sh, st: 'up', t: 0, step(dt) {
      A.t += dt; if (A.st === 'up') { u = Math.min(.2, A.t / .42 * .2); sh.forEach(s => { s.u = u; }); }
      else if (A.st === 'fly') { const m = D.par ? D.par.max : 10; u = .2 + .34 * (1 - Math.exp(-A.t * 1.3)) + .16 * Math.min(1, A.t / m); sh.forEach(s => { s.u = u; }); }
    } };
    later(.42, () => { S.setPose(i, 'attaque'); F.bendT = .1; F.dashT = heavy ? 1.1 : .8; F.gt = .3; F.vsq = 3; SND.launch(); S.shake(.35); S.ring(S.V3(F.x - F.side, 2, 0), S.PLAYER[i], 3); S.spark(S.V3(F.x - F.side, 2, .2), S.PLAYER[i], 40, 6, .5, .18); A.st = 'fly'; A.t = 0; S.setWorld(.35); });
    // 2. parade
    later(.62, () => { S.shot('follow', i, 4.5); SND.warn(); const R = D.par = parQ(D); G.ph = 'par'; E.bendT = -.06; if (D.guard) { D.guard = 0; if (!G.net || human(d)) { R.res = 'ok'; R.auto = 1; later(.45, () => settle(d, R)); return; } } if (G.net && !human(d)) { if (G.early) { Object.assign(R, G.early); G.early = null; A.resolve(R); } else banner('', `${G.net.names[d]} tente de parer…`, 1.6, true); return; } if (human(d)) { $('dock').classList.remove('off'); panel(d); } else { const L = LV[cfg.lv]; R.ai = rnd(...L.pt); R.aiOk = Math.random() < L.par * (D.bound > 0 ? .3 : 1); } });
    A.resolve = R => {
      G.ph = 'res'; if (human(d) && R.res === 'ko' && !R.shown) { R.shown = 1; wrong(d, R.q, R.bad < 0 ? '' : R.put, R.bad < 0 ? 'Cette phrase était juste' : `Il fallait repérer « ${esc(R.put)} »`); } panel(d); const ok = R.res === 'ok', per = ok && R.perfect; S.setWorld(ok ? 1 : .8); E.bendT = 0; A.st = 'end'; let tot = 0;
      if (ok) { S.setShield(d, true, per ? 0x9fe8ff : S.GOLD); SND.parry(); D.gz = Math.min(100, D.gz + 34); D.pared++; }
      const gap = Math.min(.13, 1 / sh.length); sh.forEach((s, k) => { const u0 = s.u; later(k * gap, () => { const t0 = clock; s.fin = () => { const e = clamp((clock - t0) / .16, 0, 1); s.u = u0 + ((ok ? .86 : 1) - u0) * e * e; if (e < 1) return; s.fin = null; s.on = false; const p = S.V3(E.x - E.side * (ok ? .75 : .1), s.to.y, .3);
        if (ok) { S.hitShield(); S.spark(p, 0xfff0c0, 26, 7, .5, .16); S.ring(p, S.GOLD, 1.4); SND.hit(.35); S.shake(.18); if (heavy && !R.auto) { const g = s.w / 3; tot += g; hurt(d, g, 0); } }
        else { const g = s.w, last = k === sh.length - 1; tot += g; hurt(d, g, 1); if (S.fighters[d].pose !== 'touche') S.setPose(d, 'touche'); E.vsq = -3.4; E.dashT = -.55 - k * .05; E.tiltT = .06; E.fl = .22; E.gt = .1; S.burst(p, s.big ? 2 : .9); S.letters(p, s.big ? 0xffc860 : S.SIG[F.id], s.big ? 20 : 8, 5); S.spark(p, S.SIG[F.id], s.big ? 30 : 12, 8, .5, .17); S.light(p, 0xffc070, s.big ? 3 : 1.6, .3); SND.hit(s.big ? 1 : .5); S.shake(s.big ? .45 : .2); if (last) popup('-' + Math.round(tot), d, '#ffe7a6', .7, 0); freeze = last ? .11 : s.big ? .06 : .02; if (last) { S.ring(S.V3(E.x, .06, 0), S.GOLD, 5, true); S.ring(p, 0xffffff, 3.4); flash('#fff3d0', .16); } if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {} } }; }); });
      if (!ok) S.shot('impact', i, 9);
      const T = sh.length * gap + .25; later(T, () => {
        bravo(Q, 5.2, i); P.gz = Math.min(100, P.gz + (ok ? 6 : heavy ? 34 : 20)); if (!ok) D.gz = Math.min(100, D.gz + 10); P.best = Math.max(P.best, tot);
        if (per) { const p = S.V3(F.x, 1.9, .2), a = S.V3(E.x - E.side * .8, 1.9, .2); for (let k = 0; k < 40; k++) { const t = k / 40; S.spark(S.V3(a.x + (p.x - a.x) * t, 1.9, .2), 0x9fe8ff, 1, .6, .4, .2); } hurt(i, 8, 1); S.setPose(i, 'touche'); F.vsq = -3; F.fl = .8; F.dashT = -.4; S.burst(p, 2); S.letters(p, 0x9fe8ff, 18, 5); SND.hit(1); S.shake(.5); popup('Renvoi 8', i, '#bff2ff'); }
        bars(); if (!ok) { D.err++; bars(); say(i, pick(C(i).say.score), 4.4); later(innerWidth < 700 ? 2.5 : 1.3, () => { if (innerWidth < 700 && G.bub[i]) { G.bub[i].remove(); G.bub[i] = null; } wesh(d, 4.6); }); } else say(d, pick(C(d).say.score), 4.4); });
      later(T + 5, () => { S.setShield(d, false); D.par = null; G.A = null; if (G.net && human(i)) G.net.mine = null; newQ(P); S.setWord(i, ''); if (D.rule) D.rule.at = clock; P.ai = 0; if (dead()) return; if (G.solo && i === 1) planAI(); play(); });
    };
  }
  function hurt(i, g, big) { const P = G.P[i]; P.hp = Math.max(0, Math.round((P.hp - g) * 100) / 100); if (P.hp < .5) P.hp = 0; if (big) bars(); else bars(); }
  function dead() { const l = G.P[0].hp <= 0 ? 0 : G.P[1].hp <= 0 ? 1 : -1; if (l < 0) return false; ko(l); return true; }
  function ko(l) {
    G.ph = 'end'; const E = S.fighters[l], W = S.fighters[1 - l]; $('dock').classList.add('off'); for (const i of [0, 1]) S.showWord(i, false); G.bub.forEach(b => b && b.remove()); cine(true);
    S.setPose(l, 'touche'); E.vsq = -4; E.fl = 1; S.shot('ko', l, 6); S.setWorld(.18); Sound.play(false); SND.ko(); S.shake(1); flash('#fff', .45); S.letters(S.V3(E.x, 1.9, .3), 0xffc860, 130, 9); S.ring(S.V3(E.x, 1.8, .2), 0xffffff, 6); S.burst(S.V3(E.x, 1.9, .3), 3.6); S.light(S.V3(E.x, 2.4, 1.4), 0xffc070, 8, 1.2);
    later(.9, () => { S.setPose(l, 'ko'); E.dashT = -.2; E.tiltT = 0; E.vsq = -3; S.setWorld(1); S.shake(.5); S.ring(S.V3(E.x, .06, 0), S.GOLD, 5, true); banner('K.O.', '', 1.5); });
    later(2.4, () => { G.last = pick(LANGUE.ko[cfg.c[l]] || LANGUE.dit.w4); say(l, G.last, 4.4, 4); });
    later(6.8, () => { S.shot('win', 1 - l, 2.5); S.setPose(1 - l, 'victoire'); W.dashT = .3; W.vsq = 3; SND.win(); for (let k = 0; k < 5; k++) later(k * .25, () => S.letters(S.V3(W.x + rnd(-1.5, 1.5), 3.4, 0), pick([0xffc860, S.PLAYER[1 - l]]), 26, 5)); });
    later(7.6, () => { cine(false); const w = 1 - l; $('et').textContent = G.net ? (w === G.net.me ? 'Victoire !' : `${G.net.names[w]} gagne`) : G.solo ? (w ? `${C(1).sh} gagne` : `${C(1).sh} est K.O. !`) : `${C(w).sh} gagne !`; const line = P => `${P.ok} réponse${P.ok > 1 ? 's' : ''} juste${P.ok > 1 ? 's' : ''}, ${P.pared} parade${P.pared > 1 ? 's' : ''}, meilleur coup ${Math.round(P.best)}`;
      $('es').textContent = G.net ? line(G.P[G.net.me]) : G.solo ? line(G.P[0]) : `Joueur 1 : ${line(G.P[0])}. Joueur 2 : ${line(G.P[1])}.`; $('rev').innerHTML =  (G.net ? [G.P[G.net.me]] : G.P.slice(0, G.solo ? 1 : 2)).flatMap(P => P.miss).slice(-6).map(([q, g]) => `<li>${fill(q, q.g, 'b')}${g ? ` (pas <s>${esc(g)}</s>)` : ''}<small>${nb(esc(q.x))}</small></li>`).join('') || '<li>Rien à revoir. Bravo !</li>'; if ($('rev').querySelector('small')) $('rev').insertAdjacentHTML('afterbegin', '<li><b>À revoir</b></li>'); $('hud').hidden = true; document.body.classList.remove('face'); $('again').textContent = 'Revanche'; $('again').disabled = false; $('end').hidden = false; $('again').focus(); });
  }
  function power(i) { if (can(i) && G.P[i].gz >= 100) act(i, { k: 'pw' }); }
  function doPower(i) {
    const P = G.P[i], d = 1 - i, D = G.P[d], F = S.fighters[i], E = S.fighters[d]; P.gz = 0; G.ph = 'pow'; bars(); panels(); $('dock').classList.add('off'); for (const k of [0, 1]) S.showWord(k, false); G.bub.forEach(b => b && b.remove()); cine(true);
    S.shot('close', i, 9); S.setWorld(.4); F.aura = 1.1; SND.power(); banner(C(i).pw[0], C(i).pw[1], 1.5, true); S.light(S.V3(F.x - F.side, 3, 1.6), S.SIG[F.id], 5, 1.4); S.spark(S.V3(F.x, 1.5, .2), S.SIG[F.id], 80, 4, 1.4, .16, 3);
    const id = cfg.c[i], foe = { cyrano: 6, quasimodo: 1, tartuffe: 3, lupin: 1 }[id] || 0, g = { cyrano: 4, quasimodo: 10, tartuffe: 5, lupin: 12 }[id];
    later(1.45, () => { S.setPose(i, 'attaque'); F.vsq = 3; F.gt = .4; F.dashT = foe ? .9 : .2; S.setWorld(1); S.shake(.4); if (foe) S.shot('impact', i, 8);
      if (id === 'cyrano') { for (let k = 0; k < 5; k++) S.letters(S.V3(F.x - F.side * (1 + k * .8), 2.4, .3), k % 2 ? 0xffd060 : 0xef6f8a, 16, 5); S.pageRain(E.x); }
      if (id === 'quasimodo') { S.bell(E.x + E.side * -.6); SND.bell(); D.bound = 5; for (let k = 0; k < 4; k++) later(k * .22, () => { S.ring(S.V3(E.x, 2.8, .2), S.GOLD, 3 + k * 1.3); SND.bell(); }); }
      if (id === 'tartuffe') D.gz = Math.floor(D.gz / 2);
      if (id === 'lupin') { S.pageRain(E.x, 0xcfe8f5); P.hp = Math.min(100, P.hp + 12); S.rise(F.x, 0x5fc3e4); popup('+12', i, '#bff2ff', .5, 0); }
      if (id === 'esmeralda') { P.hp = Math.min(100, P.hp + 25); S.rise(F.x, 0x3fd0c0); S.rise(F.x, 0xffd060, 1); for (let k = 0; k < 3; k++) later(k * .2, () => S.ring(S.V3(F.x, .06, 0), 0x3fd0c0, 4 + k, true)); popup('+25', i, '#9dffcf', .5, 0); }
      if (id === 'gavroche') { P.guard = 1; S.pageRain(F.x, 0xb09a7a); S.setShield(i, true, 0xff9a3c); S.shake(.5); popup('Protégé', i, '#ffd9a8', .3, 0); }
      if (!foe) SND.parry(); bars(); });
    for (let k = 0; k < foe; k++) later(1.95 + k * (id === 'tartuffe' ? .24 : .13), () => { hurt(d, g, 1); S.setPose(d, 'touche'); E.vsq = -2.6; E.fl = .25; E.dashT = -.3; const p = S.V3(E.x + rnd(-.5, .5), rnd(1.2, 2.8), .3); if (id === 'tartuffe') S.bolt(S.V3(F.x - F.side * 1.5, 2.2, 0), p, 0xa98bff); S.burst(p, 1.6); S.letters(p, 0xffe6b0, 14, 5); S.light(p, S.SIG[F.id], 2, .3); SND.hit(.8); S.shake(.35); popup(String(g), d, '#ffe7a6', k % 2 * .4, (k - (foe - 1) / 2) * 58); });
    later(3.3, () => { S.setShield(i, false); if (G.net && human(i)) G.net.mine = null; if (!dead()) play(); });
  }
  const snd = (n, v) => SND[n] && SND[n](v);
  // Instagrammaire entre deux duels (pas en ligne) ; 3 posts sur 3 corrigés = 25 % de pouvoir au départ
  function again() { if (!G || G.ph !== 'end') return; if (G.net) { Online.again(); return; } const solo = G.solo, l = G.P[0].hp <= 0 ? 0 : 1, miss = solo ? G.P[0].miss : [...G.P[0].miss, ...G.P[1].miss], lost = { id: cfg.c[l], nm: C(l).nm, txt: G.last || pick(LANGUE.dit.w4) }, won = { id: cfg.c[1 - l] }; G.ph = 'gram'; $('end').hidden = true; clearFx(); S.showPhone(true); S.shot('phone', 0, 4); SND.power();
    later(1.1, () => Insta.open({ ids: IDS, snd, miss, lost, won, done: r => { S.showPhone(false); start(solo, r === 3 ? [1, solo ? 0 : 1] : []); } })); }
  // ordinateur : il écrit son mot sous tes yeux, se trompe parfois, et t'attend quand tu lis une règle
  function planAI() { const P = G.P[1], L = LV[cfg.lv]; P.aiH = P.pf && Math.random() < .25; P.aiT = P.ai = rnd(...L.t) * (P.aiH ? 1.3 : 1); P.aiErr = Math.random() < L.err; clearSel(P); S.setWord(1, ''); }
  function stepAI(dt) { const P = G.P[1]; if (!can(1) || G.P[0].rule) return; if (P.gz >= 100) { power(1); return; } P.ai -= dt; const q = P.q, g = q.g, n = clamp(Math.floor((1.15 - P.ai / P.aiT) * g.length), 0, g.length); if (n !== P.aiN) { P.aiN = n; S.setWord(1, g.slice(0, n), Math.max(0, n - g.length + big(q))); }
    if (P.ai <= 0) { if (P.aiErr) { S.fighters[1].stun = 1.1; S.fighters[1].vsq = -2; SND.err(); oops(1); popup('Raté', 1, '#ff9aa8', .8, 0); newQ(P); planAI(); P.aiErr = false; P.ai = P.aiT = 6; return; } act(1, { k: 'atk', q: P.id, h: +!!P.aiH }); } }
  function answer(i, k) { const R = G && G.P[i].par; if (!R || R.res || G.ph !== 'par' || !human(i) || k >= R.w.length || R.t < .35) return; const ok = k === R.bad; R.res = ok ? 'ok' : 'ko'; R.perfect = ok && R.t < R.max * .32; if (!ok) SND.err(); settle(i, R); }

  // ------------------------------------------------------------ temps
  function step(dt) {
    if (freeze > 0) { freeze -= dt; S.C.trauma *= .98; return; }
    clock += dt; const due = q.filter(e => e.t <= clock).sort((a, b) => a.t - b.t); if (due.length) { q = q.filter(e => e.t > clock); const g0 = G; for (const e of due) { if (G !== g0 && g0) break; e.fn(); } }
    if (G) {
      if (G.A) { G.A.step(dt); for (const s of G.A ? G.A.sh : []) if (s.fin) s.fin(); }
      if (G.ph === 'play') { for (const i of [0, 1]) { const P = G.P[i]; for (const k of ['bound']) if (P[k] > 0 && (P[k] -= dt) <= 0) panel(i); } if (G.solo) stepAI(dt); }
      if (G.ph === 'par') { const d = G.A.d, R = G.P[d].par; R.t += dt; const b = document.querySelector('#p' + d + ' .tm i'); if (b) b.style.transform = `scaleX(${Math.max(0, 1 - R.t / R.max)})`; if (G.net && !human(d)) {} else if (!human(d) && R.t >= R.ai) { R.res = R.aiOk ? 'ok' : 'ko'; R.perfect = R.aiOk && Math.random() < .15; G.A.resolve(R); } else if (R.t >= R.max && !R.res) { R.res = 'ko'; settle(d, R); } }
      G.bub.forEach((b, i) => { if (b) { const p = S.project(S.fighters[i].x, S.C.tp.z < 6 ? 3.55 : 3.9), w = b.offsetWidth / 2 + 8; b.style.left = clamp(p.x, w, innerWidth - w) + 'px'; b.style.top = Math.max(p.y - 6, b.offsetHeight + $('hud').getBoundingClientRect().bottom + 4) + 'px'; } });
    }
    if (G && G.ph === 'play') { const k = G.P[0].bound > 0 ? 0 : G.P[1].bound > 0 ? 1 : -1; S.bind(Math.max(k, 0), k < 0 ? 0 : G.P[k].bound); }
    if (G) frame(); else S.lift(0, 0); S.step(dt); Sound.tick();
  }
  function clearFx() { S.showPhone(false); document.querySelectorAll('.dmg,.bub,#ok').forEach(e => e.remove()); $('ban').hidden = true; S.shots.forEach(s => { s.on = false; s.fin = null; }); S.setShield(0, false); S.bind(0, 0); S.setWorld(1); freeze = 0; cine(false); }
  function menu() { if (G && G.net) Online.quit(); document.body.classList.remove('face'); $('online').hidden = true; q = []; clearFx(); G = null; Sound.play(false); S.setHeat(0); for (const i of [0, 1]) { S.showWord(i, false); S.setPose(i, 'repos'); Object.assign(S.fighters[i], { dashT: 0, bendT: 0, tiltT: 0 }); } $('hud').hidden = $('end').hidden = true; $('dock').className = 'off'; $('menu').hidden = false; S.shot('menu', 0, 2.5); }
  function opts() { for (const k of ['lv', 'th']) $(k).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === +cfg[k]))); $('snd').textContent = cfg.mute ? 'Muet' : 'Son'; for (const i of [0, 1]) { $('c' + i).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === cfg.c[i]))); $('w' + i).textContent = `${C(i).nm} · ${C(i).pw[0]} : ${C(i).pw[1].toLowerCase()}`; } }

  // ------------------------------------------------------------ commandes
  for (const k of ['lv', 'th']) $(k).onclick = e => { const b = e.target.closest('button'); if (!b) return; cfg[k] = +b.dataset.v; save(); opts(); };
  for (const i of [0, 1]) { $('c' + i).innerHTML = IDS.map((id, k) => `<button data-c="${id}" aria-label="${CH[id].nm}" style="background-position:${k * 20}% 0"></button>`).join('');
    $('c' + i).onclick = async e => { const b = e.target.closest('button'); if (!b || b.dataset.c === cfg.c[i]) return; Sound.init(); SND.ui(); if (cfg.c[1 - i] === b.dataset.c) cfg.c[1 - i] = cfg.c[i]; cfg.c[i] = b.dataset.c; save(); opts(); sync(); }; }
  let ready = Promise.resolve(); function sync() { return ready = Promise.all([S.setChar(0, cfg.c[0]), S.setChar(1, cfg.c[1])]); }
  const go = solo => ready.then(() => { if (!G) start(solo); }).catch(() => { $('w0').textContent = 'Dessin introuvable : vérifie ta connexion, puis choisis à nouveau.'; ready = Promise.resolve(); });
  Insta.init(); Online.init({ cfg, CH, IDS, S, save, opts, menu, snd, alive: () => !!G, start: (c, net) => { cfg.keep = cfg.keep || cfg.c.slice(); cfg.c = c; return Promise.all([S.setChar(0, c[0]), S.setChar(1, c[1])]); }, go: net => start(false, [], net), restore: () => { if (cfg.keep) { cfg.c = cfg.keep; delete cfg.keep; sync(); } } });
  Net.on = (e, m) => e === 'msg' ? netMsg(m) : Online.ev(e);
  $('solo').onclick = () => { Sound.init(); go(true); }; $('duo').onclick = () => { Sound.init(); go(false); }; $('again').onclick = again; $('insta').onclick = () => { Sound.init(); SND.ui(); Insta.open({ ids: IDS, snd, preview: true, done: () => {} }); }; $('back').onclick = $('quit').onclick = menu; $('snd').onclick = () => { cfg.mute = !cfg.mute; Sound.mute(cfg.mute); save(); opts(); $('snd').blur(); };
  $('dock').addEventListener('pointerdown', e => { const b = e.target.closest('button'), p = e.target.closest('.pn'); if (!b || !p) return; e.preventDefault(); const i = p.id === 'p1' ? 1 : 0, t = b.dataset; if (b.disabled) return; if (t.o) option(i, +t.o); else if (t.f) proof(i, +t.f); else if ('ok' in t) gotIt(i); else if (t.m) mode(i, +t.m); else if ('go' in t) fire(i); else if ('pw' in t) power(i); else if (t.pr) answer(i, +t.pr); });
  $('dock').addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('button'); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); } });
  addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code; if (/INPUT/.test(e.target.tagName)) return; if (c === 'Escape' && G) { menu(); return; } if (!G || G.ph === 'end' || G.ph === 'gram') return;
    if (['Space', 'Enter', 'NumpadEnter'].includes(c)) e.preventDefault();
    for (const i of [0, 1].filter(human)) { const K = KY(i), P = G.P[i], go = K.go.includes(c) || ((G.solo || G.net) && KEYS[1].go.includes(c)); let k;
      if (P.par) { if (P.par.res) continue; k = go ? -1 : K.pr.indexOf(c); if (go || k >= 0) { answer(i, k); return; } continue; }
      if (P.rule) { if (go) { gotIt(i); return; } continue; }
      if ((k = K.op.indexOf(c)) >= 0) { option(i, k); return; } if ((k = K.pf.indexOf(c)) >= 0) { proof(i, k); return; }
      if (go) { fire(i); return; } if (c === K.m0) { mode(i, 0); return; } if (c === K.m1) { mode(i, 1); return; } if (c === K.pw) { power(i); return; } }
  });
  addEventListener('resize', () => { layout(); S.resize(); if (G) panels(); S.shot(G ? 'base' : 'menu', 0, 5); }); addEventListener('contextmenu', e => e.preventDefault());

  // ------------------------------------------------------------ démarrage
  window.BC = { newQ, mode, option, proof, gotIt, word, LV,  step, render: S.render, start, menu, answer, fire, power, get G() { return G; }, manual: location.hash === '#test' };
  (async () => {
    try {
      await Promise.all([document.fonts.load('900 40px Cinzel'), document.fonts.load('700 40px "Atkinson Hyperlegible"', 'é')]);
      await S.init($('gl'), { ids: cfg.c, reduced: false, high: true, progress: v => { document.querySelector('#load i').style.transform = `scaleX(${v})`; } });
    } catch (e) { console.error(e); $('lt').textContent = 'La 3D n’a pas pu démarrer sur cet appareil. Essaie avec un autre navigateur.'; return; }
    Sound.mute(cfg.mute); opts(); menu(); $('load').remove(); BC.ready = true; Online.fromLink(); if (BC.manual) return;
    let last = 0, acc = 0, n = 0; const loop = t => { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); 
      if (last && t - last < 400) { acc += t - last; if (++n === 60) { if (acc / n > 26) S.lowerRes(); acc = n = 0; } } last = t; step(dt); S.render(); }; requestAnimationFrame(loop);
  })();
}
