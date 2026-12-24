// Coach de lecture : l'enfant lit phrase après phrase, sans toucher l'écran entre deux phrases.
// lines : [{ text, id, who?, pic?, pitch?, auto? }] ; auto = réplique dite par l'app (jeu de rôle).
// Bienveillant : 3 essais au plus, on garde le meilleur, et on avance toujours.
import { speak, stopSpeaking, stars } from "./speech.js";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CHEER = ["Lovely reading!", "I understood you!", "Great voice!", "You sound like a hero!", "Well said!", "Keep going!"];
const starStr = n => "★".repeat(n) + "☆".repeat(3 - n);
export const MAX_TRIES = 3;

export function coachBlock(lines, best, title, intro) {
  return `<div class="card coach"><h3>${title}</h3>${intro}
    <div class="co-now"><div class="co-who"></div><div class="co-text">Press START and read each sentence aloud.</div><div class="heard co-out"></div></div>
    <div class="toon-bar"><i></i></div>
    <div class="row vctl"><button class="btn big co-start">▶ START</button><button class="btn co-hear">🔊 HEAR IT</button><button class="btn co-skip">NEXT ⏭</button>
      <button class="btn co-model">LISTEN FIRST: ON</button></div>
    <div class="co-list">${lines.map((l, i) => { const b = l.auto ? null : best(l.id); return `<div class="sent co-line ${l.auto ? "auto" : ""}" data-i="${i}">${l.pic || ""}<span class="stxt">${l.who ? `<b>${esc(l.who)}:</b> ` : ""}${esc(l.text)}</span><span class="sres">${b != null ? starStr(stars(b)) : ""}</span></div>`; }).join("")}</div></div>`;
}

export function bindCoach(card, getLines, { check, best, record, reward, canHear, finish }) {
  const q = s => card.querySelector(s), out = q(".co-out"), txt = q(".co-text"), who = q(".co-who"), start = q(".co-start");
  let run = 0, on = false, i = 0, model = true, silent = 0;
  const lines = () => getLines(), alive = me => me === run && card.isConnected;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const label = t => { start.textContent = t; };
  function paint(k) {
    i = k; const l = lines()[k];
    who.innerHTML = (l.pic || "") + esc(l.who || ""); txt.innerHTML = l.text.split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(" "); out.textContent = "";
    card.querySelectorAll(".co-line").forEach((e, x) => { e.classList.toggle("now", x === k); if (x === k) { const b = e.parentElement; b.scrollTop = e.offsetTop - b.offsetTop - b.clientHeight / 2; } });
    q(".toon-bar i").style.width = 100 * (k + 1) / lines().length + "%";
  }
  function stop(t = "▶ GO ON") { run++; on = false; stopSpeaking(); label(t); card.classList.remove("listening"); }
  async function go(k) {
    const me = ++run; on = true; silent = 0; label("⏸ PAUSE"); stopSpeaking();
    for (; k < lines().length; k++) {
      paint(k); const l = lines()[k];
      if (l.auto || model) { await speak(l.text, l.auto ? .88 : .8, l.auto ? l.pitch || 1 : 1); if (!alive(me)) return; }
      if (l.auto) { await wait(250); if (!alive(me)) return; continue; }
      if (!canHear) { out.innerHTML = `Your turn! Read it aloud, then tap <b>I SAID IT</b>. <button class="btn co-said">👍 I SAID IT</button>`; out.querySelector(".co-said").onclick = () => { save(k, 100, "parent"); go(k + 1); }; on = false; label("▶ GO ON"); return; }
      let top = 0;
      for (let t = 1; t <= MAX_TRIES;) {
        card.classList.add("listening");
        const r = await check(l.text, out);
        card.classList.remove("listening"); if (!alive(me)) return;
        if (!r) {
          // Rien entendu : l'essai ne compte pas. Après deux silences, on attend l'enfant.
          if (++silent >= 2) { stop("🎙️ I'M READY"); out.textContent = "Take your time. Tap the button when you are ready to read."; return; }
          continue;
        }
        silent = 0; top = Math.max(top, r.score); save(k, r.score, r.heard);
        if (r.words) txt.querySelectorAll(".w").forEach((w, x) => { w.className = "w " + (r.words[x]?.ok ? "ok" : "bad"); });
        if (r.score >= 70 || t === MAX_TRIES) { out.innerHTML = `💬 <b>${r.score >= 70 ? CHEER[Math.floor(Math.random() * CHEER.length)] : "Good effort! Let's go on."}</b>`; break; }
        t++; out.insertAdjacentHTML("afterbegin", "<b>Nice try! Listen, then say it with me.</b><br>");
        await speak(l.text, .65); if (!alive(me)) return;
      }
      await wait(900); if (!alive(me)) return;
    }
    stop("↺ AGAIN"); i = 0; txt.textContent = "You read everything aloud. Bravo!"; finish();
  }
  function save(k, score, heard) {
    const l = lines()[k]; record(l.id, score, heard);
    card.querySelectorAll(".co-line")[k].querySelector(".sres").textContent = starStr(stars(Math.max(score, best(l.id) || 0)));
    reward(score, q(".toon-bar"));
  }
  start.onclick = () => on ? stop() : go(start.textContent.includes("AGAIN") ? 0 : i);
  q(".co-hear").onclick = () => { if (on) stop(); speak(lines()[i].text, .75); };
  q(".co-skip").onclick = () => { const n = Math.min(i + 1, lines().length - 1); if (on) go(n); else { stop(); paint(n); } };
  q(".co-model").onclick = e => { model = !model; e.currentTarget.textContent = `LISTEN FIRST: ${model ? "ON" : "OFF"}`; };
  card.querySelectorAll(".co-line").forEach(e => e.onclick = () => go(+e.dataset.i));
  return { stop };
}
