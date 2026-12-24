// Lecteur des épisodes animés : décors et personnages de art.js, voix de synthèse, sous-titres anglais toujours affichés au départ.
import { EPISODES } from "./episodes.js";
import { backdrop } from "./art.js";
import { speak, stopSpeaking } from "./speech.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const episodeOf = n => EPISODES[n];
// Hauteur de voix de chaque personnage.
const PITCH = { courage: .75, hawk: .95, iroy: 1.35, rocko: .5, mischief: 1.5, inky: 1.25, thoto: 1.1, mystic: .7, nurse: 1.2, me: 1.3,
  shush: .8, gong: 1.45, goo: .6, snip: 1.15, delay: 1.35, swipe: 1.7, groan: .5, muddle: .9 };

export function cartoonBlock(e, sub, canSay) {
  return `<div class="card toon-card">
    <h3>🎬 ${esc(sub(e.title))}</h3><p>${esc(sub(e.about))}</p><div class="fr help">${esc(sub(e.aboutFr))}</div>
    <details class="words"><summary>📝 Before you watch: ${e.words.length} words</summary><ul>${e.words.map(w => `<li>${esc(w)}</li>`).join("")}</ul></details>
    <div class="toon"><div class="toon-stage"><div class="toon-bg">${backdrop(e.bg)}</div><div class="toon-cast"></div>
      <button class="toon-start" aria-label="Play">▶</button></div>
      <div class="toon-cap" aria-live="polite">Press ▶ to start the cartoon.</div>
      <div class="toon-bar"><i></i></div></div>
    <div class="row vctl"><button class="btn t-prev" aria-label="Previous">⏮</button><button class="btn t-play">▶ PLAY</button><button class="btn t-next" aria-label="Next">⏭</button>
      <button class="btn t-speed">🐢 SLOW: OFF</button><button class="btn t-cc">CC: ON</button>
      ${canSay ? `<button class="btn mic t-say">🎙️ SAY THIS LINE</button>` : ""}</div>
    <div class="heard t-heard"></div>
    <details class="words"><summary>📜 Subtitles</summary><div class="cues">${e.shots.map((s, i) => `<div class="cue" data-i="${i}">${esc(sub(s.t))}</div>`).join("")}</div></details></div>`;
}

export function bindCartoon(root, e, { sub, cast, say, done }) {
  const q = s => root.querySelector(s), box = q(".toon"), cap = q(".toon-cap"), castEl = q(".toon-cast"), bgEl = q(".toon-bg");
  let i = -1, run = 0, playing = false, slow = false, bg = e.bg;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const paintPlay = () => { q(".t-play").textContent = playing ? "⏸ PAUSE" : i < 0 ? "▶ PLAY" : i >= e.shots.length - 1 ? "↺ AGAIN" : "▶ PLAY"; q(".toon-start").hidden = playing || i >= 0; };
  function show(k) {
    i = Math.max(0, Math.min(e.shots.length - 1, k));
    const s = e.shots[i];
    if (s.bg !== bg) { bg = s.bg; bgEl.innerHTML = backdrop(bg); }
    castEl.innerHTML = s.cast.map(([id, pos]) => `<div class="actor ${pos} ${s.who === id ? "talk" : s.who ? "quiet" : ""}">${cast(id).html}</div>`).join("");
    cap.innerHTML = s.who ? `<b>${esc(cast(s.who).name)}</b> ${esc(sub(s.t))}` : `<i>${esc(sub(s.t))}</i>`;
    q(".toon-bar i").style.width = 100 * (i + 1) / e.shots.length + "%";
    root.querySelectorAll(".toon-card .cue").forEach((c, x) => c.classList.toggle("on", x === i));
  }
  function pause() { run++; playing = false; stopSpeaking(); box.classList.remove("live"); paintPlay(); }
  async function play(from) {
    const me = ++run; playing = true; stopSpeaking(); box.classList.add("live");
    for (let k = from; k < e.shots.length; k++) {
      show(k); paintPlay();
      const s = e.shots[k], text = sub(s.t), t0 = Date.now();
      await speak(text, slow ? .65 : .88, PITCH[s.who] || 1);
      if (me !== run || !box.isConnected) return;
      // Sans voix sur l'appareil, on laisse le temps de lire le sous-titre.
      const read = text.split(" ").length * 330, spent = Date.now() - t0;
      await wait(spent < read * .35 ? read - spent : 350);
      if (me !== run || !box.isConnected) return;
    }
    playing = false; box.classList.remove("live"); paintPlay(); done?.();
  }
  const toggle = () => playing ? pause() : play(i < 0 || i >= e.shots.length - 1 ? 0 : i);
  const go = k => { if (playing) play(Math.max(0, Math.min(e.shots.length - 1, k))); else { show(k); paintPlay(); } };
  q(".t-play").onclick = toggle; q(".toon-stage").onclick = toggle;
  q(".t-prev").onclick = () => go(i - 1);
  q(".t-next").onclick = () => go(i + 1);
  q(".t-speed").onclick = ev => { slow = !slow; ev.currentTarget.textContent = `🐢 SLOW: ${slow ? "ON" : "OFF"}`; if (playing) play(i); };
  q(".t-cc").onclick = ev => { const off = cap.classList.toggle("off"); ev.currentTarget.textContent = "CC: " + (off ? "OFF" : "ON"); };
  root.querySelectorAll(".toon-card .cue").forEach(c => c.onclick = () => play(+c.dataset.i));
  const b = q(".t-say");
  if (b) b.onclick = async () => {
    if (b.classList.contains("rec")) return;
    const out = q(".t-heard"); if (i < 0) { out.textContent = "Play the cartoon first!"; return; }
    pause(); const line = sub(e.shots[i].t);
    out.innerHTML = `Say: <b>${esc(line)}</b>`; b.classList.add("rec");
    const res = document.createElement("div"); out.append(res);
    try { await say(line, res); } finally { b.classList.remove("rec"); }
  };
  show(0); i = -1; cap.textContent = "Press ▶ to start the cartoon."; paintPlay();
}
