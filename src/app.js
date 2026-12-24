(() => {
  const $ = s => document.querySelector(s);
  const root = document.documentElement, body = document.body, app = $('#app');
  const pick = a => a[Math.random() * a.length | 0];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const fr = n => Math.round(n).toLocaleString('fr-FR');
  const signed = n => (n >= 0 ? '+' : '−') + fr(Math.abs(n));
  const S = { on: false, work: false, ended: false, busy: false, sound: false, calm: false, iq: 100, aura: 670, clicks: 0, secs: 0, seen: {} };

  /* ---------- Content ---------- */
  const CAST = [
    { id: 'whale', name: 'Dockerino Balenino', svc: 'Docker', st: 'IL COOK', s: '#30D158', up: '99,67 %', rar: 'RARE', rc: '#28C8FF', c: '#7CC8FF', a: 670, lore: "Ça marchait sur sa machine. Il a donc expédié sa machine." },
    { id: 'elephant', name: 'Postgresso Elefantino', svc: 'PostgreSQL', st: 'IL COOK', s: '#30D158', up: '1 847 ms', rar: 'ÉPIQUE', rc: '#C79BFF', c: '#FFB26B', a: 420, lore: "N'oublie jamais rien. Ne dort plus depuis le dernier VACUUM." },
    { id: 'ballerina', name: 'Kubernetta Crashloopina', svc: 'Kubernetes', st: 'COOKED', s: '#FF6B62', up: '67 restarts', rar: 'LÉGENDAIRE', rc: '#FFD60A', c: '#FFC2E4', a: -1000, lore: "67 redémarrages ce matin. Elle appelle ça des pirouettes." },
    { id: 'log', name: 'Tung Tung Git Log', svc: 'Git', st: 'IL ARRIVE', s: '#FF6B62', up: '3 PR en retard', rar: 'BRAINROT GOD', rc: '#FF4FB0', c: '#C9F26B', a: 6767, lore: "Tu ignores ses PR ? Il vient taper chez toi avec sa branche." },
    { id: 'croc', name: 'Crocodilo Reverse-Proxino', svc: 'Nginx', st: "À L'ENVERS", s: '#FFD60A', up: '502 raisons', rar: 'ÉPIQUE', rc: '#C79BFF', c: '#FFE14D', a: -502, lore: "C'est un reverse proxy. Il prend son métier au pied de la lettre." },
    { id: 'banana', name: 'Grafanana Bananini', svc: 'Grafana', st: 'IL COOK', s: '#30D158', up: 'ça monte', rar: 'LÉGENDAIRE', rc: '#FFD60A', c: '#B79BFF', a: 1337, lore: "Toutes ses courbes montent. Personne ne sait ce qu'elles mesurent." },
    { id: 'giraffe', name: 'Jirafa Backlogini', svc: 'Jira', st: 'DÉBORDÉE', s: '#FFD60A', up: '412 tickets', rar: 'RARE', rc: '#28C8FF', c: '#8CE0C0', a: -412, lore: "Un ticket par vertèbre. Le prochain sprint va lui faire un torticolis." },
    { id: 'penguin', name: 'Pingouino Packet-Lossini', svc: 'Réseau', st: 'IL PERD TOUT', s: '#FF6B62', up: '33 % en vrac', rar: 'SECRET', rc: '#FFFFFF', c: '#FF9C93', a: -33, lore: "Il livre tous tes paquets. Enfin, presque tou…" }
  ];
  const STORY = [
    "J'ai déployé un vendredi à 16 h 59.", "Mon chef m'avait dit : ne touche à rien.", "J'ai donc touché à tout.",
    "J'ai corrigé une faute dans un commentaire.", "La prod est tombée.", "Toute la prod.", "Même celle des voisins.",
    "Le monitoring a envoyé une seule alerte :", "« frérot ».", "J'ai ouvert les logs.", "Les logs m'ont regardé.",
    "À 17 h, j'ai fermé mon ordi", "et j'ai dit : bon week-end, chat.", "Depuis, un rondin de bois tape à ma porte",
    "avec une branche.", "Elle n'est même pas à jour avec main.", "Partie 2 à 67 likes."
  ];
  const CHAT = [['xX_SudoSniper_Xx', 'W deploy'], ['stagiaire_67', "c'est quoi la prod ?"], ['mamie_docker', 'il cook ou il crame là ?'], ['relecteur_pro', "LGTM (j'ai pas lu)"],
    ['chef_de_projet', 'ça prend 5 min non ?'], ['kevin.exe', 'attends quoi'], ['bot_officiel', 'FEUR'], ['rondin_verifie', 'tung'], ['la_prod', 'aled'], ['npm_install', '1 847 failles mais ça va'],
    ['dev_senior', 'ça dépend'], ['regex_enjoyer', '.*'], ['chrome_ram', 'miam'], ['chat', 'is this real?'], ['le_dns', "c'était moi"], ['qa_en_sueur', 'je peux avoir les specs'],
    ['cache_navigateur', 'vide-moi'], ['git_blame', "c'est toi en 2024"], ['wifi_salle_reu', 'je pars en pause'], ['imprimante_2e', 'PC LOAD LETTER'], ['rubber_duck', 'coin']];
  const NEWS = ["Un développeur a lu la documentation. Ses proches sont sans nouvelles.", "Le DNS plaide non coupable. Personne n'y croit.", "Mewing en réunion : nouveau record, 1 h 47 sans dire un mot.",
    "Neuf dentistes sur dix déconseillent de déployer le vendredi. Le dixième est d'astreinte.", "« Ça marche chez moi » élu roman de l'année.", "Chrome prélève la fanum tax. Il te reste 300 Mo.",
    "L'aura de la salle serveur dévisse de 12 000 points.", "Un ticket estimé à « 5 minutes » fête ses 3 ans.", "Kubernetta entame sa 68e pirouette. Le public retient son souffle."];
  const EVENTS = [[1000, "a fermé un ticket sans l'ouvrir"], [-3000, 'git push --force sur main'], [670, 'a dit « ça dépend » en réunion'], [-1200, 'a répondu à tous'], [2000, 'a supprimé 400 lignes, rien ne casse'],
    [-800, 'micro ouvert, bruit de chips'], [500, 'a accusé le cache avec aplomb'], [-2500, 'DELETE sans WHERE'], [1500, 'mewing 47 min pendant la rétro'], [-600, 'a laissé un console.log("prout")'], [900, "a dit « c'est le DNS », c'était le DNS"]];
  const REPLIES = ["Chat n'en sait rien. Chat est un PNJ.", "La réponse est en page 2 de Google. Personne n'en est revenu.", "C'est le DNS. C'est toujours le DNS.", "Skill issue.", "Ça dépend. (Signé : un dev senior)", "As-tu essayé d'avoir plus d'aura ?",
    "Résolu par l'auteur : « c'est bon j'ai trouvé ». Aucune explication.", "Question fermée : doublon d'une question sans réponse."];
  const VICTIMS = [['📅', 'le planning'], ['🔋', 'ta motivation'], ['📚', 'la documentation'], ['💰', 'le budget'], ['🧠', 'ton cerveau'], ['☕', 'ta pause'], ['🦆', 'le canard en plastique'], ['🏖️', 'tes congés']];

  /* ---------- Sound: everything is synthesised, nothing is downloaded ---------- */
  let ac, out, noise, beatTimer;
  const initAudio = () => {
    if (ac) { ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC(); out = ac.createGain(); out.gain.value = .55;
    const cp = ac.createDynamicsCompressor(); out.connect(cp).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  };
  const drive = k => { const w = ac.createWaveShaper(), c = new Float32Array(257); for (let i = 0; i < 257; i++) c[i] = Math.tanh((i / 128 - 1) * k); w.curve = c; return w; };
  const tone = (type, f0, f1, t, dur, vol, node) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g).connect(node || out); o.start(t); o.stop(t + dur + .02);
  };
  const hiss = (t, dur, vol, freq, type = 'highpass') => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + dur + .02);
  };
  const live = () => S.sound && ac && !S.work;
  const fx = {
    boom() { if (!live()) return; const t = ac.currentTime, w = drive(4); w.connect(out); tone('sine', 78, 34, t, 1.7, .9, w); tone('triangle', 150, 40, t, .5, .5, w); hiss(t, .18, .5, 500, 'lowpass'); },
    tung() { if (!live()) return; const t = ac.currentTime; tone('sine', 340, 170, t, .22, 1); tone('triangle', 690, 330, t, .09, .6); hiss(t, .05, .5, 900, 'bandpass'); },
    coin() { if (!live()) return; const t = ac.currentTime; tone('square', 988, 988, t, .07, .1); tone('square', 1319, 1319, t + .07, .22, .1); },
    tick() { if (!live()) return; tone('square', 520, 480, ac.currentTime, .035, .08); },
    aww() { if (!live()) return; const t = ac.currentTime; [311, 294, 277, 247].forEach((f, i) => tone('sawtooth', f, f * (i === 3 ? .8 : .98), t + i * .24, i === 3 ? .8 : .22, .16)); },
    horn() { if (!live()) return; const t = ac.currentTime; [0, .16, .32, .5].forEach((o, i) => [466, 587, 698].forEach(f => tone('sawtooth', f, f * .97, t + o, i === 3 ? .7 : .13, .13))); },
    squish() { if (!live()) return; const t = ac.currentTime; hiss(t, .35, .5, 700, 'bandpass'); tone('sine', 210, 48, t, .4, .7); },
    ring() { if (!live()) return; tone('sine', 3400, 3350, ac.currentTime, 2.2, .06); hiss(ac.currentTime, .5, .5, 300, 'lowpass'); }
  };
  /* Original loop: distorted 3-3-2 kick, cowbell riff in D minor. */
  const RIFF = [587, 0, 587, 698, 0, 587, 0, 523, 587, 0, 440, 0, 523, 0, 466, 440, 587, 0, 587, 880, 0, 784, 0, 698, 587, 0, 698, 0, 523, 0, 466, 523];
  let step = 0, nextT = 0;
  const beat = () => {
    if (!live()) { nextT = 0; return; }
    if (!nextT || nextT < ac.currentTime - .2) nextT = ac.currentTime + .05;
    while (nextT < ac.currentTime + .3) {
      const k = step % 16, t = nextT;
      if ([0, 3, 6, 8, 11, 14].includes(k)) { const w = drive(6), g = ac.createGain(); g.gain.value = .2; w.connect(g).connect(out); tone('sine', 130, 42, t, .24, 1, w); }
      if (k === 4 || k === 12) hiss(t, .14, .16, 1500, 'bandpass');
      if (k % 2) hiss(t, .035, .06, 7500);
      const f = RIFF[step % 32]; if (f) { tone('square', f, f, t, .19, .045); tone('square', f * 1.504, f * 1.504, t, .13, .032); }
      step++; nextT += 60 / 134 / 4;
    }
  };
  const say = (text, lang = 'it-IT', rate = 1, pitch = 1) => {
    if (!live() || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text), v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
    u.lang = lang; u.rate = rate; u.pitch = pitch; if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  const hush = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };
  const setSound = v => { S.sound = v; if (v) initAudio(); else hush(); $('#snd').textContent = v ? '🔊' : '🔇'; };

  /* ---------- Build the board ---------- */
  $('#cast').innerHTML = CAST.map((c, i) => `<button class="card" data-i="${i}" style="--c:${c.c};--s:${c.s};--rc:${c.rc}"><span class="rar">${c.rar}</span><span class="art">${CHARS.svg(c.id)}</span>
    <span class="meta"><h2 title="${c.name}">${c.name}</h2><span class="row"><span class="st">${c.st}</span><em>${c.up}</em></span></span></button>`).join('');
  $('#parade').innerHTML = CAST.map((c, i) => CHARS.svg(c.id).replace('<svg ', `<svg style="--i:${i}" `)).join('');
  $('#knock .pic').innerHTML = CHARS.svg('log');
  $('#tick').innerHTML = [0, 1].map(() => NEWS.map(n => `<span>${n}</span><i>🪵</i>`).join('')).join('');

  /* ---------- Feedback ---------- */
  const shake = () => { if (S.calm) return; body.classList.remove('shake'); void body.offsetWidth; body.classList.add('shake'); setTimeout(() => body.classList.remove('shake'), 340); };
  const fly = (x, y, text, color = '#FFD60A') => { const e = document.createElement('div'); e.className = 'fly stroke'; e.textContent = text; e.style.cssText = `left:${x}px;top:${y}px;color:${color}`; body.append(e); setTimeout(() => e.remove(), 1250); };
  let toastT; const toast = (title, text) => { const t = $('#toast'); t.innerHTML = ''; const b = document.createElement('b'); b.textContent = title; t.append(b, text); t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3400); };

  /* ---------- Aura ---------- */
  const hist = Array.from({ length: 48 }, (_, i) => 670 + Math.sin(i / 3) * 500 + rnd(-300, 300)); hist[47] = S.aura;
  const size = (cv, cap = 1.5) => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, cap), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return [w, h, d]; };
  const drawAura = () => {
    const cv = $('#aura'), [w, h, d] = size(cv, 2), g = cv.getContext('2d'); if (!w) return;
    const lo = Math.min(...hist), hi = Math.max(...hist), Y = v => h - 9 * d - (v - lo) / (hi - lo || 1) * (h - 20 * d), X = i => i / (hist.length - 1) * (w - 34 * d) + 5 * d;
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = d;
    for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, h * i / 4); g.lineTo(w, h * i / 4); g.stroke(); }
    g.lineWidth = 4 * d; g.lineCap = g.lineJoin = 'round';
    for (let i = 1; i < hist.length; i++) { g.strokeStyle = hist[i] >= hist[i - 1] ? '#30D158' : '#FF5A50'; g.beginPath(); g.moveTo(X(i - 1), Y(hist[i - 1])); g.lineTo(X(i), Y(hist[i])); g.stroke(); }
    g.font = `${20 * d}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(hist[47] >= hist[46] ? '🗿' : '💀', X(47) + 14 * d, Math.max(12 * d, Math.min(h - 12 * d, Y(hist[47]))));
  };
  const addAura = (n, why) => { S.aura += n; hist.push(S.aura); hist.shift(); $('#auraN').textContent = signed(S.aura); $('#score').textContent = fr(S.aura); if (why) $('#auraEv').textContent = `${signed(n)} : ${why}`; drawAura(); };

  /* ---------- The IQ countdown drives the whole escalation ---------- */
  const setIQ = v => {
    S.iq = Math.max(0, v); const n = Math.ceil(S.iq);
    $('#iqn').textContent = n; $('#iqm').setAttribute('aria-valuenow', n);
    $('#iqb').style.transform = `scaleX(${S.iq / 100})`; $('#iqb').style.background = S.iq > 67 ? 'var(--green)' : S.iq > 33 ? 'var(--orange)' : 'var(--red)';
    body.classList.toggle('s2', S.iq <= 67 && S.iq > 33); body.classList.toggle('s3', S.iq <= 33);
  };
  const lose = n => { if (!S.ended) setIQ(S.iq - n); };
  const story = async () => {
    if (S.busy || S.work || S.ended || !S.on) return;
    if (S.iq <= 0) return finish();
    if (S.iq <= 67 && !S.seen.six) { S.seen.six = 1; return sixSeven(); }
    if (S.iq <= 40 && !S.seen.log) { S.seen.log = 1; return knock(); }
  };
  const sixSeven = async () => {
    S.busy = true; $('#sixseven').classList.add('on'); if (!S.calm) body.classList.add('tilt');
    fx.horn(); say('six seven! six seven!', 'en-US', 1, 1.5); await sleep(3000);
    body.classList.remove('tilt'); $('#sixseven').classList.remove('on'); addAura(67, 'QI à 67, il fallait que ça arrive'); S.busy = false;
  };
  const knock = async () => {
    S.busy = true; const k = $('#knock'), b = k.querySelector('b'), cr = [...k.querySelectorAll('.crack path')];
    b.textContent = ''; cr.forEach(c => c.style.display = 'none'); k.classList.add('on'); void k.offsetWidth; k.classList.add('in'); await sleep(620);
    for (let i = 0; i < 3; i++) { k.classList.add('hit'); fx.tung(); shake(); cr[i].style.display = 'block'; b.innerText = Array(i + 1).fill('TUNG').join('\n'); await sleep(170); k.classList.remove('hit'); await sleep(300); }
    b.innerText = 'RELIS\nMES PR'; fx.boom(); say('Tung tung tung, git log!'); await sleep(1700);
    k.classList.remove('in'); await sleep(420); k.classList.remove('on'); addAura(-3000, "3 PR t'attendent depuis mardi"); S.busy = false;
  };
  const time = s => s < 60 ? `${s} s` : `${s / 60 | 0} min ${String(s % 60).padStart(2, '0')}`;
  const finish = () => {
    S.ended = true; closeReveal(); hush(); fx.aww(); $('#eT').textContent = time(S.secs); $('#eA').textContent = signed(S.aura); $('#eC').textContent = fr(S.clicks);
    $('#copy').textContent = 'COPIER MON SCORE'; $('#end').classList.add('on'); app.inert = true; $('#again').focus();
  };
  $('#again').onclick = () => { Object.assign(S, { ended: false, seen: {}, secs: 0, clicks: 0, aura: 670 }); addAura(0, 'nouveau cerveau, mêmes erreurs'); setIQ(100); $('#end').classList.remove('on'); app.inert = false; fx.coin(); };
  $('#copy').onclick = async e => {
    const t = `J'ai tenu ${time(S.secs)} sur SIGMABOARD avant de perdre tout mon QI. Aura finale : ${signed(S.aura)}. À toi.`;
    try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    e.target.textContent = 'COPIÉ, VA CONTAMINER';
  };

  /* ---------- Creature reveal ---------- */
  let revT, revLog; const rev = $('#reveal');
  const closeReveal = () => { if (!rev.classList.contains('on')) return; clearTimeout(revT); rev.classList.remove('on'); S.busy = false; if (revLog && !S.ended && !S.work) knock(); revLog = false; };
  $('#cast').onclick = e => {
    const b = e.target.closest('.card'); if (!b || S.busy) return; const c = CAST[b.dataset.i]; S.busy = true;
    rev.style.setProperty('--c', c.c); rev.style.setProperty('--rc', c.rc); rev.querySelector('.rar').textContent = c.rar; rev.querySelector('.pic').innerHTML = CHARS.svg(c.id);
    rev.querySelector('h2').textContent = c.name; rev.querySelector('p').textContent = c.lore; rev.classList.add('on'); revLog = c.id === 'log';
    fx.boom(); shake(); say(c.name.replace('-', ' ') + '!', 'it-IT', .95, 1.1); addAura(c.a, `${c.name} est passé te voir`); lose(3); revT = setTimeout(closeReveal, 3800);
  };
  rev.onclick = closeReveal;

  /* ---------- Search ---------- */
  let ansT; const strip = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const ENDS = [[/\bquoi$/, 'FEUR'], [/\bhein$/, 'APANYAN'], [/\boui$/, 'STITI'], [/\bnon$/, 'BRIL'], [/\bqui$/, 'RIKOU'], [/\bou$/, 'ISTITI'], [/\bcomment$/, 'TAIRE'], [/\b(67|six seven|6 7)$/, '6 7']];
  $('.search').onsubmit = e => {
    e.preventDefault(); const v = strip($('#q').value), a = $('#ans'); if (!v) return; const hit = ENDS.find(x => x[0].test(v));
    a.className = 'answer'; void a.offsetWidth; a.classList.add('on'); a.classList.toggle('feur', !!hit);
    a.textContent = hit ? hit[1] : /vendredi|deploy|deploi|prod/.test(v) ? 'Non. Repose ça tout de suite.' : pick(REPLIES);
    if (hit) { fx.boom(); shake(); say(hit[1].toLowerCase(), 'fr-FR', .9, .6); lose(4); if (hit[1] === '6 7' && !S.busy) sixSeven(); } else { fx.coin(); lose(2); }
    $('#q').value = ''; clearTimeout(ansT); ansT = setTimeout(() => a.classList.remove('on'), 3600);
  };

  /* ---------- Casino ---------- */
  const SYM = ['🚀', '🔥', '💀', '🍌', '🪵', '67'];
  $('#spin').onclick = async e => {
    const btn = e.currentTarget, reels = [...document.querySelectorAll('.reel')]; if (btn.disabled) return; btn.disabled = true; $('#luck').textContent = 'La CI tourne. Ne respire plus.'; lose(2);
    const r = Math.random(), three = r < .2, near = r < .75, a = pick(SYM), o = pick(SYM.filter(x => x !== a)), res = three ? [a, a, a] : near ? [a, a, o] : [a, o, pick(SYM.filter(x => x !== o))];
    reels.forEach(x => x.classList.add('spin'));
    const flick = setInterval(() => { reels.forEach(x => { if (x.classList.contains('spin')) x.firstChild.textContent = pick(SYM); }); fx.tick(); }, 90);
    for (let i = 0; i < 3; i++) { await sleep(i === 2 ? 1300 : 650); reels[i].classList.remove('spin'); reels[i].firstChild.textContent = res[i]; fx.tung(); }
    clearInterval(flick); const b = btn.getBoundingClientRect(), x = b.left + b.width / 2;
    if (three) { fx.horn(); shake(); fly(x, b.top, '+6 700 AURA', '#30D158'); addAura(6700, 'la prod a survécu à un vendredi'); $('#luck').textContent = 'JACKPOT. La prod tient. Ne touche plus à rien.'; }
    else { fx.aww(); addAura(-670, 'rollback, encore un'); fly(x, b.top, '−670 AURA', '#FF5A50'); $('#luck').textContent = near ? 'Si près. 99 % des devs arrêtent juste avant de gagner.' : pick(['Rollback. Personne n\'a rien vu.', 'Erreur 500, dont 499 de ta faute.', 'La prod te répond : « frérot ».']); }
    btn.textContent = 'REDÉPLOYER'; btn.disabled = false;
  };

  /* ---------- Hydraulic press ---------- */
  let vi = 0, pressing = false;
  const press = async user => {
    if (pressing || S.work || S.ended) return; pressing = true; const p = $('#press'); p.classList.add('pressed');
    await sleep(1130); if (user) { fx.squish(); lose(2); const b = p.getBoundingClientRect(); fly(b.left + b.width / 2, b.top + 30, 'APLATI', '#FF9F0A'); } $('#victName').textContent = `RIP ${VICTIMS[vi][1]}`;
    await sleep(1340); vi = (vi + 1) % VICTIMS.length; $('#vict').textContent = VICTIMS[vi][0]; $('#victName').textContent = VICTIMS[vi][1]; p.classList.remove('pressed'); pressing = false;
  };
  $('#press').onclick = () => press(true);

  /* ---------- Fake feed: captions, chat, likes ---------- */
  let likes = 6767; $('#like').onclick = e => { likes += 67; $('#likes').textContent = fr(likes); const b = e.currentTarget.getBoundingClientRect(); fly(b.left, b.top, pick(['❤️', '🗿', '67', '🔥'])); fx.coin(); lose(1); };
  $('#com').onclick = () => { talk(['toi', pick(['premier', 'qui en 2027 ?', 'feur', 'je suis au travail là'])]); lose(1); };
  $('#share').onclick = () => { toast('PARTAGE REFUSÉ', 'Tu as déjà assez fait de mal. Envoie plutôt le fichier.'); lose(1); };
  const COL = ['#FFD60A', '#7CE0FF', '#FF9BD2', '#9CF0A8', '#FFB26B']; let ci = 0;
  const talk = m => { const p = document.createElement('p'), b = document.createElement('b'); m = m || CHAT[ci++ % CHAT.length]; b.textContent = m[0] + ' '; b.style.setProperty('--c', COL[ci % 5]); p.append(b, m[1]); const c = $('#chat'); c.append(p); while (c.children.length > 5) c.firstChild.remove(); };
  const captions = async () => {
    const box = $('#capt');
    for (let i = 0; ; i = (i + 1) % STORY.length) {
      const words = STORY[i].replace(/ ([:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) h (\d+)/g, '$1\u00a0h\u00a0$2').replace(/(\d) h,/g, '$1\u00a0h,').split(' ');
      while (S.work || S.ended || document.hidden || S.busy) await sleep(300);
      if (live()) say(STORY[i], 'fr-FR', 1.2, 1); box.classList.toggle('bad', /tombée|Toute|logs m/.test(STORY[i]));
      for (let j = 0; j < words.length; j += 3) {
        const g = words.slice(j, j + 3); box.innerHTML = ''; const sp = g.map(w => { const s = document.createElement('span'); s.textContent = w; box.append(s, ' '); return s; });
        for (const s of sp) { sp.forEach(x => x.classList.remove('on')); s.classList.add('on'); await sleep(150 + s.textContent.length * 32); }
      }
      await sleep(320);
    }
  };

  /* ---------- Endless runner ---------- */
  const cv = $('#run'), g = cv.getContext('2d'), LW = 1.72, PD = 3.3;
  const R = { lane: 1, x: 0, y: 0, vy: 0, dist: 0, obs: [], coins: [], next: 16, free: 1, manual: 0, ghost: 0 };
  const LABELS = ['JIRA', 'RÉUNION', 'DAILY', 'URGENT', 'LEGACY', 'PROD', 'SPRINT', 'IE 11'], TC = [['#FF3B30', '#B3221A', '#FF8A80'], ['#FFD60A', '#C29E00', '#FFEB7A'], ['#8E5CFF', '#5F35C4', '#BBA0FF'], ['#FF4FB0', '#BF2A7C', '#FF9BD2'], ['#30D158', '#1C9A3C', '#8CF0A6']];
  const spawn = z => {
    const free = Math.max(0, Math.min(2, R.free + pick([-1, 0, 1]))); R.free = free;
    [0, 1, 2].filter(l => l !== free).forEach((l, i) => { if (i === 0 || Math.random() < .72) { const low = Math.random() < .3; R.obs.push({ l, z, len: low ? .5 : rnd(3, 6), h: low ? .95 : 2.5, low, c: pick(TC), t: pick(LABELS) }); } });
    for (let i = 0; i < 5; i++) R.coins.push({ l: free, z: z + i * 1.35 });
  };
  const steer = d => { if (!S.on || S.work || S.ended) return; R.manual = 6; R.lane = Math.max(0, Math.min(2, R.lane + d)); fx.tick(); };
  const jump = () => { R.manual = 6; if (R.y <= 0) { R.vy = 7.4; R.y = .01; } };
  cv.onpointerdown = e => { const b = cv.getBoundingClientRect(), f = (e.clientX - b.left) / b.width; f < .36 ? steer(-1) : f > .64 ? steer(1) : jump(); };
  const quad = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const HINT = matchMedia('(pointer: coarse)').matches ? 'touche : tu joues' : 'flèches ou clic : tu joues'; let last = 0;
  const frame = ts => {
    requestAnimationFrame(frame); const min = S.calm ? 60 : 15; if (ts - last < min) return; const dt = Math.min(.05, (ts - last) / 1000); last = ts;
    if (!S.on || S.work || S.ended || document.hidden) return;
    const v = S.calm ? 4 : 9.5 + (100 - S.iq) * .06; R.dist += v * dt;
    while (R.next < R.dist + 62) { spawn(R.next); R.next += 11.5; }
    const me = R.dist + PD;
    if (R.manual > 0) R.manual -= dt; else { const ahead = R.coins.find(c => c.z > me - .4), blocked = o => o.z + o.len > me - .6 && o.z < me + 1.2; if (ahead && ahead.l !== R.lane) { const to = R.lane + Math.sign(ahead.l - R.lane); if (!R.obs.some(o => o.l === to && blocked(o))) R.lane = to; } }
    R.x += ((R.lane - 1) * LW - R.x) * Math.min(1, dt * 12); if (R.y > 0) { R.vy -= 20 * dt; R.y = Math.max(0, R.y + R.vy * dt); } R.ghost = Math.max(0, R.ghost - dt);
    R.coins = R.coins.filter(c => { if (Math.abs(c.z - me) < .5 && Math.abs((c.l - 1) * LW - R.x) < .7) { if (R.manual > 0) { S.aura += 1; fx.coin(); } else S.aura += 1; $('#score').textContent = fr(S.aura); return false; } return c.z > R.dist + 1.2; });
    if (!R.ghost && R.manual > 0) { const o = R.obs.find(o => o.z < me + .2 && o.z + o.len > me - .2 && Math.abs((o.l - 1) * LW - R.x) < .95 && R.y < o.h - .1); if (o) { R.ghost = 1.8; const b = cv.getBoundingClientRect(); fly(b.left + b.width / 2, b.top + b.height * .6, 'COOKED', '#FF5A50'); fx.boom(); shake(); addAura(-500, `percuté par ${o.t}`); lose(2); } }
    R.obs = R.obs.filter(o => o.z + o.len > R.dist + 1);
    $('#pilot').textContent = R.manual > 0 ? 'tu joues au travail' : HINT;
    draw(ts);
  };
  const draw = ts => {
    const [w, h] = size(cv, 1.5); if (!w) return; const wide = w > h, f = wide ? h * .62 : w * .6, hor = h * (wide ? .2 : .31), camH = wide ? 3.6 : (h * .79 - hor) * PD / f, cx = w / 2, camX = R.x * .45;
    const P = (x, y, z) => { const d = Math.max(.9, z - R.dist), s = f / d; return [cx + (x - camX) * s, hor + (camH - y) * s, s]; };
    const sky = g.createLinearGradient(0, 0, 0, hor + 20); sky.addColorStop(0, '#1B8CFF'); sky.addColorStop(1, '#A8E6FF'); g.fillStyle = sky; g.fillRect(0, 0, w, hor + 2);
    g.fillStyle = '#FFF3B0'; g.beginPath(); g.arc(w * .76, hor * .62, h * .035, 0, 7); g.fill(); g.fillStyle = '#C9A27A'; g.fillRect(0, hor, w, h - hor);
    const far = R.dist + 60, near = R.dist + .9, HB = ['#FF8A5C', '#5CC8FF', '#FFD166', '#C68CFF', '#7BE08A'];
    quad([P(-2.75, 0, near), P(-2.75, 0, far), P(2.75, 0, far), P(2.75, 0, near)], '#8D6A4C');
    for (let z = Math.ceil(R.dist / 1.1) * 1.1 + 44; z > near; z -= 1.1) [-1, 0, 1].forEach(l => quad([P(l * LW - .7, 0, z), P(l * LW + .7, 0, z), P(l * LW + .7, 0, z + .32), P(l * LW - .7, 0, z + .32)], '#6A4A31'));
    [-1, 0, 1].forEach(l => [-.5, .5].forEach(o => quad([P(l * LW + o - .05, .05, near), P(l * LW + o - .015, .05, far), P(l * LW + o + .015, .05, far), P(l * LW + o + .05, .05, near)], '#DCE3F2')));
    const L = 7, b0 = Math.floor(R.dist / L);
    for (let i = b0 + 8; i >= b0; i--) for (const sd of [-1, 1]) {
      const z1 = Math.max(near, i * L), z2 = (i + 1) * L - .5, H = 4 + ((i * 7 + (sd > 0 ? 3 : 0)) % 5) * .8, c = HB[(i * 3 + (sd > 0 ? 2 : 0)) % 5], x = sd * 3.1; if (z2 < near) continue;
      quad([P(x, 0, z1), P(x * 4, 0, z1), P(x * 4, H, z1), P(x, H, z1)], c); quad([P(x, 0, z1), P(x, 0, z2), P(x, H, z2), P(x, H, z1)], c); quad([P(x, 0, z1), P(x, 0, z2), P(x, H, z2), P(x, H, z1)], 'rgba(5,7,26,.28)');
      for (let k = 0; k < 3; k++) for (let m = 0; m < 2; m++) { const a = i * L + .7 + k * 2, y = 1.3 + m * 1.5; if (a > near && y + 1 < H) quad([P(x, y, a), P(x, y, a + 1.1), P(x, y + .9, a + 1.1), P(x, y + .9, a)], '#FFF6C9'); }
    }
    const items = [...R.obs.map(o => ({ z: o.z, o })), ...R.coins.map(c => ({ z: c.z, c })), { z: R.dist + PD, me: 1 }].filter(i => i.z < R.dist + 58).sort((a, b) => b.z - a.z);
    for (const it of items) {
      if (it.me) { hero(P, ts); continue; }
      if (it.c) { const [x, y, s] = P((it.c.l - 1) * LW, .55, it.z), q = s * .24, sq = Math.abs(Math.cos(ts / 160 + it.z)); g.fillStyle = '#7A5200'; g.beginPath(); g.ellipse(x, y, q * Math.max(.25, sq) + s * .035, q + s * .035, 0, 0, 7); g.fill(); g.fillStyle = '#FFD60A'; g.beginPath(); g.ellipse(x, y, q * Math.max(.2, sq), q, 0, 0, 7); g.fill(); continue; }
      const o = it.o, x = (o.l - 1) * LW, a = x - .74, b = x + .74, z1 = Math.max(near, o.z), z2 = o.z + o.len; if (z2 <= near) continue;
      quad([P(a, o.h, z1), P(b, o.h, z1), P(b, o.h, z2), P(a, o.h, z2)], o.c[2]);
      if (a > camX) quad([P(a, 0, z1), P(a, 0, z2), P(a, o.h, z2), P(a, o.h, z1)], o.c[1]); if (b < camX) quad([P(b, 0, z1), P(b, 0, z2), P(b, o.h, z2), P(b, o.h, z1)], o.c[1]);
      if (o.z < near) continue; const [lx, by, s] = P(a, 0, o.z), W = 1.48 * s, T = by - o.h * s; g.fillStyle = o.c[0]; g.fillRect(lx, T, W, o.h * s); g.strokeStyle = '#05071A'; g.lineWidth = Math.max(1, s * .05); g.strokeRect(lx, T, W, o.h * s);
      if (!o.low) { g.fillStyle = '#0B1B4D'; g.fillRect(lx + W * .1, T + s * .2, W * .8, s * .72); g.fillStyle = '#FFF6C9'; [.2, .8].forEach(k => { g.beginPath(); g.arc(lx + W * k, by - s * .38, s * .12, 0, 7); g.fill(); }); }
      if (s > 9) { const ty = o.low ? T + o.h * s * .5 : T + s * 1.35; g.fillStyle = '#fff'; g.fillRect(lx + W * .04, ty - s * .22, W * .92, s * .44); g.fillStyle = '#05071A'; g.font = `${s * .36}px 'Lilita One'`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.t, lx + W / 2, ty + s * .02, W * .84); }
    }
  };
  const hero = (P, ts) => {
    if (R.ghost && (ts / 120 | 0) % 2) return; const [x, y0, s] = P(R.x, 0, R.dist + PD), y = y0 - R.y * s, u = s / 100, t = S.calm ? 0 : ts / 85, sw = Math.sin(t), bob = Math.abs(Math.cos(t)) * 7 * u, lean = ((R.lane - 1) * LW - R.x) * .22;
    g.fillStyle = 'rgba(5,7,26,.35)'; g.beginPath(); g.ellipse(x, y0, 42 * u, 11 * u, 0, 0, 7); g.fill();
    g.save(); g.translate(x, y - bob); g.rotate(lean); g.scale(u, u); g.lineCap = g.lineJoin = 'round';
    const lim = (a, b, c, d, col, wd) => { for (const [k, q] of [['#05071A', wd + 9], [col, wd]]) { g.strokeStyle = k; g.lineWidth = q; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } };
    const rr = (a, b, c, d, r, col, wd = 6) => { g.beginPath(); g.roundRect(a, b, c, d, r); g.fillStyle = col; g.fill(); if (wd) { g.strokeStyle = '#05071A'; g.lineWidth = wd; g.stroke(); } };
    lim(-13, -58, -15, -22 + sw * 16, '#2B4BD8', 17); lim(13, -58, 15, -22 - sw * 16, '#2B4BD8', 17); rr(-30, -20 + sw * 16, 27, 16, 6, '#fff'); rr(4, -20 - sw * 16, 27, 16, 6, '#fff');
    lim(-32, -108, -47, -80 - sw * 15, '#FF3B30', 15); lim(32, -108, 47, -80 + sw * 15, '#FF3B30', 15); rr(-35, -126, 70, 74, 20, '#FF3B30'); rr(-25, -117, 50, 52, 12, '#FFD60A');
    g.fillStyle = '#05071A'; g.font = "34px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('67', 0, -90);
    g.beginPath(); g.arc(0, -150, 28, 0, 7); g.fillStyle = '#6B3A1E'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#05071A'; g.stroke(); g.beginPath(); g.arc(0, -153, 33, Math.PI, 0); g.lineWidth = 13; g.stroke(); g.strokeStyle = '#28C8FF'; g.lineWidth = 6; g.stroke(); rr(-41, -162, 15, 28, 7, '#28C8FF'); rr(26, -162, 15, 28, 7, '#28C8FF'); g.restore();
  };

  /* ---------- Boss key ---------- */
  const ROWS = [['Ramettes A4 80 g', 'Reprographie', 40, 4.9], ['Stylos bille bleus', 'Accueil', 120, .35], ['Classeurs à levier', 'Archives', 25, 2.8], ['Agrafeuses de bureau', 'Secrétariat', 6, 7.5], ['Agrafeuse sigma', 'Direction', 1, 67], ['Chemises cartonnées', 'Archives', 200, .18], ['Piles AA (lot de 4)', 'Logistique', 30, 3.2], ['Bloc-notes repositionnables', 'Projets', 67, 1.1], ['Marqueurs effaçables', 'Salles de réunion', 24, 1.45], ['Marqueurs qui marchent', 'Salles de réunion', 0, 1.45], ['Cartouches noires', 'Reprographie', 8, 38.5], ['Rondin de bois', 'Informatique', 3, 0], ['Enveloppes C4', 'Courrier', 500, .09]];
  const eur = n => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €', sum = ROWS.reduce((a, r) => a + r[2] * r[3], 0), E = '<td></td>'.repeat(5);
  $('#work').innerHTML = `<div class="t">Suivi des fournitures, T4</div><div class="f">F16&nbsp;&nbsp;&nbsp;=SOMME(F2:F14)</div><div class="g"><table><tr><th></th>${[...'ABCDEFGHIJK'].map(c => `<th>${c}</th>`).join('')}</tr>
    <tr class="h"><th>1</th><td>Réf.</td><td>Désignation</td><td>Service</td><td>Quantité</td><td>Prix unitaire</td><td>Total</td>${E}</tr>
    ${ROWS.map((r, i) => `<tr><th>${i + 2}</th><td>FRN-${String(i + 101)}</td><td>${r[0]}</td><td>${r[1]}</td><td class="n">${r[2]}</td><td class="n">${eur(r[3])}</td><td class="n">${eur(r[2] * r[3])}</td>${E}</tr>`).join('')}
    <tr><th>15</th>${'<td></td>'.repeat(11)}</tr><tr class="h"><th>16</th><td></td><td>Total</td><td></td><td></td><td></td><td class="n">${eur(sum)}</td>${E}</tr>
    ${Array.from({ length: 22 }, (_, i) => `<tr><th>${i + 17}</th>${'<td></td>'.repeat(11)}</tr>`).join('')}</table></div><div class="s"><span>Feuille 1</span><button id="back">Prêt</button></div>`;
  const boss = v => {
    S.work = v === undefined ? !S.work : v; $('#work').classList.toggle('on', S.work); document.title = S.work ? 'Suivi des fournitures T4' : 'SIGMABOARD'; body.classList.toggle('hold', S.work || !S.on);
    if (S.work) { hush(); if (ac) ac.suspend(); } else if (S.sound && ac) ac.resume();
  };
  $('#boss').onclick = () => boss(true); $('#back').onclick = () => boss(false);

  /* ---------- Controls ---------- */
  $('#snd').onclick = () => setSound(!S.sound);
  $('#bang').onclick = () => { const f = $('#flash'); if (!root.classList.contains('light') && !S.calm) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); fx.ring(); setTimeout(() => root.classList.add('light'), 160); } else root.classList.toggle('light'); lose(1); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); boss(); return; }
    if (!S.on || S.work || e.target.matches('input')) return;
    const m = { ArrowLeft: () => steer(-1), ArrowRight: () => steer(1), ArrowUp: jump }[e.key]; if (m) { e.preventDefault(); m(); }
  });
  addEventListener('click', () => { if (S.on && !S.work && !S.ended) S.clicks++; });
  addEventListener('resize', drawAura);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (ac) ac.suspend(); } else if (S.sound && ac && !S.work) ac.resume(); });

  /* ---------- Clock ---------- */
  const clock = () => { const d = new Date(); $('#clock').textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const every = (ms, fn) => setInterval(() => { if (S.on && !S.work && !S.ended && !document.hidden) fn(); }, ms);

  const start = loud => {
    if (S.on) return; S.calm = $('#calm').checked; body.classList.toggle('calm', S.calm); setSound(loud); S.on = true; if (!S.work) body.classList.remove('hold'); $('#gate').classList.add('off'); app.inert = false;
    clock(); setIQ(100); addAura(0, 'connexion pendant les heures de travail'); fx.boom(); for (let i = 0; i < 3; i++) talk(); captions(); beatTimer = setInterval(beat, 100);
    every(1000, () => { S.secs++; clock(); if (!S.busy) lose(.55); story(); }); every(1700, () => talk()); every(4200, () => { const e = pick(EVENTS); addAura(...e); }); every(7000, () => press(false));
    every(26000, () => { if (!S.busy) toast(...pick([['LE STAGIAIRE A DONNÉ 5 €', '« force à la prod »'], ['RAPPEL', 'Réunion dans 5 min : préparer la réunion de demain.'], ['NOUVEAU SUCCÈS', 'Ouvrir un dashboard et ne rien surveiller.'], ['TUNG TUNG GIT LOG', 'est en train de taper…']])); });
  };
  $('#calm').checked = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#goLoud').onclick = () => start(true); $('#goMute').onclick = () => start(false);
  body.classList.remove('hold');
  requestAnimationFrame(frame);
  if (location.hash === '#test') window.__S = { S, setIQ, sixSeven, knock, finish, boss, R };
})();
