import "./config.js";
const CHAT_ON = false; // tạm ẩn chat nhóm, đổi thành true để mở lại
const V = "https://www.gstatic.com/firebasejs/13.5.0/firebase-";
const auth = () => window.ccrAuth?.() || {};
const name = () => window.findUser?.(auth().mnv)?.fullName || auth().mnv;

const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
// biểu tượng từ Tabler Icons (giấy phép MIT)
const tabler = p => svg("").replace('<path d=""/>', p);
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
#ccrchat-cp.kb #ccrchat-cf{padding-top:2px;padding-bottom:2px}
#ccrchat-ct{flex:1;min-width:0;font-size:17px;padding:11px 6px;border:0;outline:0;background:none;color:#141415}
#ccrchat-cf svg{width:30px;height:30px;stroke-width:1.6}
#ccrchat-cf button,#ccrchat-cf label{min-width:48px;height:48px;border-radius:24px}
#ccrchat-cf button:active,#ccrchat-cf label:active{background:#eef0f3}
#ccrchat-send{color:#0068ff!important}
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
<form id="ccrchat-cf"><button type="button" id="ccrchat-emo" aria-label="Biểu tượng cảm xúc">${tabler('<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 10l.01 0"/><path d="M15 10l.01 0"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/>')}</button>
<input id="ccrchat-ct" maxlength="1000" placeholder="Tin nhắn" autocomplete="off">
<button type="button" id="ccrchat-more" aria-label="Trả lời nhanh">${tabler('<path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>')}</button>
<label id="ccrchat-pic" aria-label="Gửi ảnh">${tabler('<path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/>')}<input id="ccrchat-file" type="file" accept="image/*" hidden></label>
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
  if (!CHAT_ON || busy || !owner || document.hidden) return;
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
    M.onMessage(messaging, p => { load(); window.ccrCanhBaoMoi?.(p.notification); });
    M.onRegistered(messaging, async id => {
      fid = id; localStorage.setItem("chat_fid", id);
      const tb = t => { const el = document.getElementById("cb-tb"); if (el) el.textContent = t; };
      try { await api({ action: "on", fid: id }); localStorage.setItem("cb_ok", "1"); tb(""); }
      catch (e) { localStorage.removeItem("cb_ok"); tb("Chưa đăng ký được máy này: " + e.message); }
      window.ccrCbNut?.();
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
  $("ccrchat-ct").value = ""; bar();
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
  for (const i of ["more", "pic"]) $("ccrchat-" + i).hidden = has;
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
function sync() {
  const now = auth().mnv || "";
  $("ccrchat-cb").hidden = !CHAT_ON || !now || document.getElementById("drawer")?.hidden === false;
  if (!btn.hidden && !btn.style.left) {
    const pos = JSON.parse(localStorage.getItem("chat_pos") || "null");
    if (pos) place(...pos);
  }
  if (now === owner) return;
  if (!now) localStorage.removeItem("cb_ok");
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

// Bàn phím mở: khung chat co đúng phần màn hình còn thấy, ô nhập nằm sát bàn phím
const panel = $("ccrchat-cp"), vv = window.visualViewport;
function fit() {
  if (!vv) return;
  Object.assign(panel.style, { top: vv.offsetTop + "px", height: vv.height + "px", bottom: "auto" });
  $("ccrchat-cl").scrollTop = $("ccrchat-cl").scrollHeight;
}
vv?.addEventListener("resize", fit);
vv?.addEventListener("scroll", () => panel.style.top = vv.offsetTop + "px");
$("ccrchat-ct").addEventListener("focus", () => panel.classList.add("kb"));
$("ccrchat-ct").addEventListener("blur", () => panel.classList.remove("kb"));
$("ccrchat-cb").addEventListener("click", fit);

// ===== TRANG CẢNH BÁO =====
document.body.insertAdjacentHTML("beforeend", `
<style>
#cb-nut{position:relative}
/* thêm chuông nên thu hẹp lề để tên app không bị cắt */
@media (max-width:480px){body>header{padding-left:10px!important;padding-right:10px!important;gap:2px!important}
body>header .logo{font-size:16px;gap:6px}body>header .ib{width:36px}body>header #ubtn{padding:8px 11px}}
#cb-so{position:absolute;top:2px;right:1px;min-width:17px;height:17px;border-radius:9px;background:#e5252a;font:bold 11px/17px system-ui;padding:0 3px;box-sizing:border-box}
#cb-trang{touch-action:pan-y;overscroll-behavior:contain;position:fixed;inset:0;z-index:9997;display:flex;flex-direction:column;background:var(--bg,#f2f4f5);color:var(--ink,#141415);font-family:-apple-system,system-ui,"Segoe UI",sans-serif}
#cb-nut[hidden],#cb-so[hidden],#cb-trang[hidden],#cb-bat[hidden],#cb-toast[hidden]{display:none}
#cb-trang .h{display:flex;align-items:center;gap:6px;padding:calc(12px + env(safe-area-inset-top)) 16px 12px;background:var(--bar,#f8f8f9);border-bottom:1px solid var(--line,#dee1e5)}
#cb-trang .h b{flex:1;font-size:17px;font-weight:600}
#cb-trang .h button{display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:12px;background:none;color:var(--ink,#141415)}
#cb-trang .h button:active{background:var(--card2,#f2f4f5)}
#cb-bat{margin:12px 16px 0;padding:12px;border:1px solid var(--line,#dee1e5);border-radius:12px;background:var(--card,#f8f8f9);color:var(--acct,#116acf);font-size:15px;font-weight:600}
#cb-tb,#cb-tt{text-align:center;font-size:13px;color:var(--mut,#6f7782);padding:6px 16px 0}
#cb-ds{flex:1;overflow:auto;padding:0 16px calc(16px + env(safe-area-inset-bottom));max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}
#cb-ds h4{margin:16px 2px 8px;font-size:13px;font-weight:600;color:var(--mut,#6f7782)}
#cb-ds section{background:var(--card,#f8f8f9);border:1px solid var(--line,#dee1e5);border-radius:16px;padding:0 14px}
#cb-ds article{padding:10px 0;overflow-wrap:anywhere}
#cb-ds article+article{border-top:1px solid var(--line,#dee1e5)}
#cb-ds article div{display:flex;align-items:center;gap:8px}
#cb-ds i{flex:none;width:8px;height:8px;border-radius:4px;background:var(--acct,#116acf)}
#cb-ds .vuot i{background:#d93025}
#cb-ds b{flex:1;min-width:0;font-size:15px;font-weight:600}
#cb-ds small{flex:none;color:var(--mut,#6f7782);font-size:13px}
#cb-ds p{margin:2px 0 0 16px;font-size:14px;color:var(--mut,#6f7782);white-space:pre-wrap}
#cb-ds .vuot p{color:var(--ink,#141415)}
#cb-toast{position:fixed;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:10000;padding:12px;border-radius:12px;background:#111;color:#fff;white-space:pre-wrap}
</style>
<div id="cb-trang" hidden><div class="h"><button id="cb-dong" aria-label="Đóng">${svg("M15 5l-7 7 7 7")}</button><b>Cảnh báo</b><button id="cb-xoa" aria-label="Xoá thông báo">${svg("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5")}</button><button id="cb-tai" aria-label="Tải lại">${svg("M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5")}</button></div>
<button id="cb-bat" hidden>Bật thông báo trên máy này</button><div id="cb-tb" role="status"></div><div id="cb-tt" role="status"></div><div id="cb-ds"></div></div>
<div id="cb-toast" role="alert" hidden></div>`);
// nút chuông trên thanh đầu trang, cùng kiểu nút tìm kiếm
$("sbtn").insertAdjacentHTML("beforebegin", `<button class="ib" id="cb-nut" type="button" aria-label="Cảnh báo" hidden>${svg("M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4").replace('width="24" height="24"', 'width="22" height="22"')}<span id="cb-so" hidden></span></button>`);
// không cho phóng to trang cảnh báo (kể cả iPhone)
for (const ev of ["gesturestart", "gesturechange", "touchmove", "dblclick"])
  $("cb-trang").addEventListener(ev, e => { if (ev !== "touchmove" || e.touches.length > 1) e.preventDefault(); }, { passive: false });
let cbDs = [], cbAi = "", cbNhip = 0;
const cbXoa = () => Number(localStorage.getItem("cb_clear")) || 0;
const cbDoc = () => Number(localStorage.getItem("cb_read")) || 0;
function cbVe() {
  if (!$("cb-trang").hidden && cbDs.length) localStorage.setItem("cb_read", cbDs[0].time);
  const n = cbDs.filter(x => x.time > cbDoc()).length;
  $("cb-so").hidden = !n; $("cb-so").textContent = n > 9 ? "9+" : n;
  const ds = [];
  let ngay = "", nhom;
  for (const x of cbDs) {
    const d = new Date(x.time), n = d.toLocaleDateString("vi-VN");
    if (n !== ngay) {
      const h = document.createElement("h4");
      h.textContent = n === new Date().toLocaleDateString("vi-VN") ? "Hôm nay" : n;
      nhom = document.createElement("section"); ds.push(h, nhom); ngay = n;
    }
    const a = document.createElement("article"), dong = document.createElement("div"), p = document.createElement("p");
    const t = document.createElement("b"), g = document.createElement("small");
    if (x.title.includes("VƯỢT")) a.className = "vuot";
    t.textContent = x.title.replace(/^[^\p{L}\p{N}]+/u, "");
    g.textContent = d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    p.textContent = x.body;
    dong.append(document.createElement("i"), t, g); a.append(dong, p); nhom.append(a);
  }
  $("cb-ds").replaceChildren(...ds);
}
async function cbTai() {
  try {
    cbDs = (await api({ action: "canhbao" })).items.filter(x => x.time > cbXoa()); cbVe();
    $("cb-tt").textContent = cbDs.length ? "" : "Chưa có cảnh báo nào.";
  } catch (e) { $("cb-tt").textContent = "Không tải được: " + e.message; }
}
async function cbBat() {
  try {
    if (!window.Notification) throw new Error("Trên iPhone hãy thêm app vào màn hình chính trước");
    if (await Notification.requestPermission() !== "granted") throw new Error("Bạn chưa cho phép thông báo");
    await push(); cbNutDk();
  } catch (e) { $("cb-tt").textContent = e.message; }
}
// đã đăng ký thì ẩn nút
function cbNutDk() {
  $("cb-bat").hidden = window.Notification?.permission === "granted" && localStorage.getItem("cb_ok") === "1";
}
window.ccrCbNut = cbNutDk;
window.ccrCanhBaoMoi = n => {
  if (!n) return;
  $("cb-toast").textContent = n.title + "\n" + n.body; $("cb-toast").hidden = false;
  setTimeout(() => $("cb-toast").hidden = true, 8000); cbTai();
};
$("cb-toast").onclick = () => $("cb-toast").hidden = true;
$("cb-nut").onclick = () => { $("cb-trang").hidden = false; cbNutDk(); cbVe(); cbTai(); };
$("cb-dong").onclick = () => $("cb-trang").hidden = true;
$("cb-tai").onclick = cbTai;
$("cb-xoa").onclick = () => {
  if (!cbDs.length || !confirm("Xoá tất cả thông báo trên máy này?")) return;
  localStorage.setItem("cb_clear", cbDs[0].time);
  cbDs = []; cbVe(); $("cb-tt").textContent = "Chưa có cảnh báo nào.";
};
$("cb-bat").onclick = cbBat;
// chạm lần đầu sau khi đăng nhập thì tự hỏi quyền thông báo
addEventListener("click", function hoi() {
  if (!auth().mnv) return;
  removeEventListener("click", hoi, true);
  if (window.Notification?.permission === "default") cbBat();
}, true);
setInterval(() => {
  const now = auth().mnv || "";
  $("cb-nut").hidden = !now;
  if (!now) $("cb-trang").hidden = true;
  if (now !== cbAi) { cbAi = now; if (now) cbTai(); }
}, 300);
// đang mở trang: tải mỗi phút, đang đóng: 5 phút
setInterval(() => { if (cbAi && !document.hidden && (++cbNhip % 5 === 0 || !$("cb-trang").hidden)) cbTai(); }, 60000);
