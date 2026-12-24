import "./config.js";
const V = "https://www.gstatic.com/firebasejs/13.5.0/firebase-";
const auth = () => window.ccrAuth?.() || {};
const name = () => window.findUser?.(auth().mnv)?.fullName || auth().mnv;

const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
document.body.insertAdjacentHTML("beforeend", `
<style>
#ccrchat-cb{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9998;border:0;border-radius:28px;padding:14px 18px;background:#0068ff;color:#fff;font-size:16px;box-shadow:0 4px 14px #0068ff55}
#ccrchat-cb{touch-action:none;user-select:none;-webkit-user-select:none}
#ccrchat-n{position:absolute;top:-6px;right:-4px;min-width:22px;height:22px;border-radius:11px;background:#e5252a;font:bold 13px/22px system-ui;padding:0 4px;box-sizing:border-box}
#ccrchat-n[hidden]{display:none}
#ccrchat-cp{touch-action:pan-y;position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#e9edf2;color:#141415}
#ccrchat-cp[hidden],#ccrchat-cb[hidden]{display:none}
#ccrchat-cp .h{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 8px 8px;background:linear-gradient(90deg,#0085ff,#00b2f5);color:#fff}
#ccrchat-cp .h b{flex:1;font-size:18px}
#ccrchat-cp button,#ccrchat-cp label{display:grid;place-items:center;min-width:44px;height:44px;border:0;border-radius:22px;background:none;color:inherit;cursor:pointer}
#ccrchat-cn{background:#ffffff30!important}
#ccrchat-cs{text-align:center;font-size:13px;color:#555;padding:4px}
#ccrchat-cl{flex:1;overflow:auto;padding:4px 10px}
#ccrchat-cl .m{width:fit-content;max-width:80%;margin:6px 0;padding:8px 12px;border-radius:16px;background:#fff;white-space:pre-wrap;overflow-wrap:anywhere}
#ccrchat-cl .me{margin-left:auto;background:#d5ebff}
#ccrchat-cl small{display:block;font-size:11px;color:#6f7782}
#ccrchat-cl img{display:block;width:220px;max-width:100%;min-height:80px;border-radius:10px}
#ccrchat-cf{display:flex;align-items:center;gap:2px;padding:6px 4px calc(6px + env(safe-area-inset-bottom));background:#fff;color:#5f6368;border-top:1px solid #dde1e6}
#ccrchat-ct{flex:1;min-width:0;font-size:17px;padding:11px 6px;border:0;outline:0;background:none;color:#141415}
#ccrchat-cf svg{width:30px;height:30px;stroke-width:1.6}
#ccrchat-cf button,#ccrchat-cf label{min-width:48px;height:48px;border-radius:24px}
#ccrchat-cf button:active,#ccrchat-cf label:active{background:#eef0f3}
#ccrchat-send{color:#0068ff!important}
#ccrchat-tray p{margin:0;padding:6px 4px;font-size:15px;color:#141415}
#ccrchat-cf [hidden],#ccrchat-tray[hidden]{display:none!important}
#ccrchat-tray{display:flex;flex-wrap:wrap;gap:6px;padding:8px;background:#fff}
#ccrchat-tray button{height:40px;border-radius:20px;background:#f0f2f5;padding:0 12px;font-size:18px}
#ccrchat-tray .t{font-size:14px}
</style>
<button id="ccrchat-cb" hidden>Chat nhóm<span id="ccrchat-n" hidden></span></button>
<div id="ccrchat-cp" hidden>
<div class="h"><button id="ccrchat-cx" aria-label="Đóng">${svg("M15 5l-7 7 7 7")}</button><b>Chat nhóm</b><button id="ccrchat-cn" aria-label="Bật thông báo" title="Bật thông báo">${svg("M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4")}</button></div>
<div id="ccrchat-cs" role="status"></div><div id="ccrchat-cl"></div>
<div id="ccrchat-tray" hidden></div>
<form id="ccrchat-cf"><button type="button" id="ccrchat-emo" aria-label="Biểu tượng cảm xúc">${svg("M9 3h6c4.5 0 6 1.5 6 6v6c0 4.5-1.5 6-6 6H9c-4.5 0-6-1.5-6-6V9c0-4.5 1.5-6 6-6zM8.5 9v1M15.5 9v1M7.5 14c2.5 2.5 6.5 2.5 9 0M11.5 16v1a1.8 1.8 0 0 0 3.5 0v-1.5")}</button>
<input id="ccrchat-ct" maxlength="1000" placeholder="Tin nhắn" autocomplete="off">
<button type="button" id="ccrchat-more" aria-label="Trả lời nhanh">${svg("M4.5 10a2 2 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0M19.5 10a2 2 0 1 0 .01 0")}</button>
<button type="button" id="ccrchat-mic" aria-label="Nói để nhập chữ">${svg("M12 3c-2-1.5-5-.5-5 3v5c0 3 3 4 5 3M3.5 11c0 8 11 10 14 3M10.5 18.5V22M7.5 22h6M13 11l3.500-8 3.500 8M14.200 8.500h4.600")}</button>
<label id="ccrchat-pic" aria-label="Gửi ảnh">${svg("M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM8.5 6.5a2 2 0 1 0 .01 0M3 17c2-4 4-5 6-2.500s4 2 5.500 0 4-4 6.500-.500")}<input id="ccrchat-file" type="file" accept="image/*" hidden></label>
<button id="ccrchat-send" aria-label="Gửi" hidden>${svg("M4 12l16-8-6 16-3-6z")}</button></form></div>`);
const $ = id => document.getElementById(id);
let last = 0, busy = false, owner = "", fid = localStorage.getItem("chat_fid");

async function api(body) {
  const r = await (await fetch(self.CHAT_URL, { method: "POST",
    body: JSON.stringify({ ...auth(), ...body }) })).json();
  if (r.error) throw new Error(r.error);
  return r;
}
async function load() {
  if (busy || !owner || document.hidden) return;
  busy = true;
  try {
    const { items } = await api({ action: "list", after: last });
    const first = !last;
    for (const m of items) { add(m); last = m.id; }
    if (!first && items.some(m => m.mnv !== auth().mnv)) navigator.vibrate?.(60);
    if (items.length) $("ccrchat-cl").scrollTop = $("ccrchat-cl").scrollHeight;
    for (const m of items) if (m.mnv !== owner && m.id > read()) unread.add(m.id);
    badge();
    $("ccrchat-cs").textContent = "";
  } catch (e) { $("ccrchat-cs").textContent = e.message; }
  busy = false;
}
const unread = new Set();
const read = () => Number(localStorage.getItem("chat_read_" + owner)) || 0;
function badge() {
  if (!$("ccrchat-cp").hidden) { localStorage.setItem("chat_read_" + owner, last); unread.clear(); }
  $("ccrchat-n").hidden = !unread.size;
  $("ccrchat-n").textContent = unread.size > 9 ? "9+" : unread.size;
}
function add(m) {
  const box = document.createElement("div"), info = document.createElement("small");
  const mine = m.mnv === auth().mnv;
  box.className = mine ? "m me" : "m";
  info.textContent = (mine ? "" : m.name + ", ") + new Date(m.time).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  if (m.img) {
    const img = new Image(); img.alt = "Ảnh";
    api({ action: "img", id: m.id }).then(r => {
      img.onload = () => $("ccrchat-cl").scrollTop = $("ccrchat-cl").scrollHeight;
      img.src = "data:image/jpeg;base64," + r.data;
    }).catch(() => img.alt = "Không tải được ảnh");
    box.append(img);
  } else box.append(m.text);
  box.append(info); $("ccrchat-cl").append(box);
}
async function shrink(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.src = url; await img.decode();
  const k = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = img.width * k; c.height = img.height * k;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(url);
  return c.toDataURL("image/jpeg", 0.7).split(",")[1];
}
async function push() {
  const { initializeApp } = await import(V + "app.js");
  const M = await import(V + "messaging.js");
  const reg = await navigator.serviceWorker.register("firebase-messaging-sw.js", { scope: "fcm/" });
  const w = reg.installing || reg.waiting;
  if (w && !reg.active) await new Promise(ok => w.addEventListener("statechange",
    () => w.state === "activated" && ok()));
  const messaging = M.getMessaging(window.chatApp ||= initializeApp(self.FIREBASE_CONFIG));
  if (!window.chatReady) {
    window.chatReady = true;
    M.onMessage(messaging, load);
    M.onRegistered(messaging, async id => {
      fid = id; localStorage.setItem("chat_fid", id);
      await api({ action: "on", fid: id });
    });
  }
  await M.register(messaging, { vapidKey: self.VAPID_KEY, serviceWorkerRegistration: reg });
}
const btn = $("ccrchat-cb");
let drag, moved = false;
function place(x, y) {
  const left = Math.max(4, Math.min(x, innerWidth - btn.offsetWidth - 4));
  const top = Math.max(60, Math.min(y, innerHeight - btn.offsetHeight - 24));
  Object.assign(btn.style, { left: left + "px", top: top + "px", right: "auto", bottom: "auto" });
}
btn.onpointerdown = e => {
  const r = btn.getBoundingClientRect();
  drag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top }; moved = false;
  btn.setPointerCapture(e.pointerId);
};
btn.onpointermove = e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 8) moved = true;
  if (moved) place(drag.left + dx, drag.top + dy);
};
btn.onpointerup = btn.onpointercancel = () => {
  if (drag && moved) localStorage.setItem("chat_pos", JSON.stringify([btn.offsetLeft, btn.offsetTop]));
  drag = null;
};
btn.onclick = () => {
  if (moved) return;
  $("ccrchat-cp").hidden = false; badge(); load();
  $("ccrchat-cl").scrollTop = $("ccrchat-cl").scrollHeight;
};
let start;
$("ccrchat-cp").ontouchstart = e => start = e.touches.length === 1 ? e.touches[0] : null;
$("ccrchat-cp").ontouchend = e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX, dy = e.changedTouches[0].clientY - start.clientY;
  if (dx > 80 && Math.abs(dy) < 60) $("ccrchat-cp").hidden = true;
};
$("ccrchat-cx").onclick = () => $("ccrchat-cp").hidden = true;
$("ccrchat-cn").onclick = async () => {
  try {
    if (await Notification.requestPermission() !== "granted") throw new Error("Bạn chưa cho phép thông báo");
    await push(); $("ccrchat-cs").textContent = "Đã bật thông báo";
  } catch (e) { $("ccrchat-cs").textContent = "Lỗi: " + e.message; }
};
$("ccrchat-cf").onsubmit = async e => {
  e.preventDefault();
  const text = $("ccrchat-ct").value.trim();
  if (!text) return;
  $("ccrchat-ct").value = ""; bar(); rec?.abort();
  try { await api({ action: "send", text, name: name() }); navigator.vibrate?.(40); await load(); }
  catch (err) { $("ccrchat-ct").value = text; bar(); $("ccrchat-cs").textContent = err.message; }
};
$("ccrchat-file").onchange = async e => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  $("ccrchat-cs").textContent = "Đang gửi ảnh…";
  try {
    await api({ action: "send", image: await shrink(file), name: name() });
    navigator.vibrate?.(40); $("ccrchat-cs").textContent = ""; await load();
  } catch (err) { $("ccrchat-cs").textContent = "Không gửi được ảnh: " + err.message; }
};
const input = $("ccrchat-ct"), tray = $("ccrchat-tray");
// có chữ thì hiện nút gửi, trống thì hiện 3 nút như Zalo
function bar() {
  const has = !!input.value.trim();
  $("ccrchat-send").hidden = !has;
  for (const i of ["more", "mic", "pic"]) $("ccrchat-" + i).hidden = has;
}
input.oninput = bar;
input.onfocus = () => tray.hidden = true;
function openTray(kind, list, pick) {
  if (!tray.hidden && tray.dataset.kind === kind) { tray.hidden = true; return; }
  tray.dataset.kind = kind; tray.hidden = false;
  tray.replaceChildren(...list.map(t => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = t; if (kind === "quick") b.className = "t";
    b.onclick = () => pick(t); return b;
  }));
}
$("ccrchat-emo").onclick = () => openTray("emo", ["😀","😂","😊","😍","😮","😢","😡","👍","👌","🙏","💪","✅","❌","⚠️","🔥","❤️"],
  t => { input.value += t; bar(); });
$("ccrchat-more").onclick = () => openTray("quick", ["Đã nhận", "OK", "Đang kiểm tra", "Đang xử lý", "Đã xong", "Gọi cho tôi"],
  t => { input.value = t; tray.hidden = true; bar(); });
let rec;
$("ccrchat-mic").onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // mở bàn phím và hiện hướng dẫn ngay trên thanh nhập
  const fallback = () => {
    $("ccrchat-cs").textContent = "";
    input.focus();
    const p = document.createElement("p");
    p.textContent = "🎤 Máy này chưa nhận giọng nói trực tiếp. Hãy bấm nút micro ở góc bàn phím rồi đọc.";
    tray.replaceChildren(p); tray.dataset.kind = "voice"; tray.hidden = false;
  };
  // app "Thêm vào MH chính" trên iPhone thường không nhận được giọng nói
  if (!SR || navigator.standalone) return fallback();
  if (rec) return rec.stop();
  const before = input.value;
  rec = new SR(); rec.lang = "vi-VN"; rec.interimResults = true;
  rec.onresult = e => {
    input.value = (before + " " + Array.from(e.results, r => r[0].transcript).join("")).trim().slice(0, 1000);
  };
  let heard = false;
  const wait = setTimeout(() => { if (!heard) { rec?.abort(); fallback(); } }, 7000);
  rec.addEventListener("result", () => heard = true);
  rec.addEventListener("end", () => clearTimeout(wait));
  rec.onerror = () => { heard = true; fallback(); };
  rec.onend = () => { rec = null; bar(); if ($("ccrchat-cs").textContent === "Đang nghe…") $("ccrchat-cs").textContent = ""; };
  $("ccrchat-cs").textContent = "Đang nghe…";
  try { rec.start(); } catch { rec = null; clearTimeout(wait); fallback(); }
};
function sync() {
  const now = auth().mnv || "";
  $("ccrchat-cb").hidden = !now || document.getElementById("drawer")?.hidden === false;
  if (!btn.hidden && !btn.style.left) {
    const pos = JSON.parse(localStorage.getItem("chat_pos") || "null");
    if (pos) place(...pos);
  }
  if (now === owner) return;
  if (!now && fid) api({ action: "off", fid }).catch(() => {});
  owner = now; last = 0; $("ccrchat-cl").textContent = ""; $("ccrchat-cp").hidden = true;
  unread.clear(); badge(); load();
  if (now && window.Notification?.permission === "granted") push().catch(console.warn);
}
setInterval(sync, 300);
let tick = 0;
// đang mở chat: tải mỗi 10 giây, đang đóng: 30 giây (đỡ tốn hạn mức)
setInterval(() => { if (++tick % 3 === 0 || !$("ccrchat-cp").hidden) load(); }, 10000);
document.addEventListener("visibilitychange", load);
