import "./config.js";
/* THÔNG BÁO HOẠT ĐỘNG: nút chuông, trang cảnh báo và thông báo đẩy */
const V = "https://www.gstatic.com/firebasejs/13.5.0/firebase-";
const auth = () => window.ccrAuth?.() || {};
const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const $ = id => document.getElementById(id);
let fid = localStorage.getItem("chat_fid"), owner = "";

async function api(body) {
  const r = await (await fetch(self.CHAT_URL, { method: "POST",
    body: JSON.stringify({ ...auth(), ...body }) })).json();
  if (r.error) throw new Error(r.error);
  return r;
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
    M.onMessage(messaging, p => { window.ccrCanhBaoMoi?.(p.notification); });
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
// đăng nhập thì đăng ký lại máy đã cho phép, đăng xuất thì ngừng gửi thông báo về máy này
setInterval(() => {
  const now = auth().mnv || "";
  if (now === owner) return;
  if (!now) localStorage.removeItem("cb_ok");
  if (!now && fid) api({ action: "off", fid }).catch(() => {});
  owner = now;
  if (now && window.Notification?.permission === "granted") push().catch(console.warn);
}, 300);

// ===== TRANG CẢNH BÁO =====
document.body.insertAdjacentHTML("beforeend", `
<style>
#cb-nut{position:relative}
@media (max-width:360px){html body>header .ib{width:36px;min-width:36px;height:36px;margin-left:2px}html body>header #ubtn{min-width:0;height:36px;margin-left:2px;padding:0 9px}html body>header .logo{font-size:18px;gap:5px}}
/* thêm chuông nên thu hẹp lề để tên app không bị cắt */
@media (max-width:480px){body>header{padding-left:10px!important;padding-right:10px!important;gap:2px!important}
body>header .logo{font-size:16px;gap:6px}body>header .ib{width:36px}body>header #ubtn{padding:8px 11px}}
#cb-so{position:absolute;top:2px;right:1px;min-width:17px;height:17px;border-radius:9px;background:#e5252a;font:bold 11px/17px system-ui;padding:0 3px;box-sizing:border-box}
#cb-trang{touch-action:pan-y;overscroll-behavior:contain;position:fixed;inset:0;z-index:9997;display:flex;flex-direction:column;background:var(--bg,#f2f4f5);color:var(--ink,#141415);font-family:-apple-system,system-ui,"Segoe UI",sans-serif}
#cb-nut[hidden],#cb-so[hidden],#cb-trang[hidden],#cb-bat[hidden],#cb-toast[hidden]{display:none}
#cb-trang .h{display:flex;align-items:center;gap:6px;padding:calc(8px + env(safe-area-inset-top)) 8px 8px;background:#da303d;color:#fff}
#cb-trang .h b{flex:1;font-size:17px;font-weight:600}
#cb-trang .h button{display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:12px;background:none;color:#fff}
#cb-trang .h button:active{background:#ffffff30}
#cb-bat{margin:12px 16px 0;padding:12px;border:1px solid var(--line,#dee1e5);border-radius:12px;background:var(--card,#f8f8f9);color:var(--acct,#da303d);font-size:15px;font-weight:600}
#cb-tb,#cb-tt{text-align:center;font-size:13px;color:var(--mut,#6f7782);padding:6px 16px 0}
#cb-ds{flex:1;overflow:auto;padding:0 16px calc(16px + env(safe-area-inset-bottom));max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}
#cb-ds h4{margin:16px 2px 8px;font-size:13px;font-weight:600;color:var(--mut,#6f7782)}
#cb-ds section{background:var(--card,#f8f8f9);border:1px solid var(--line,#dee1e5);border-radius:16px;padding:0 14px}
#cb-ds article{padding:10px 0;overflow-wrap:anywhere}
#cb-ds article+article{border-top:1px solid var(--line,#dee1e5)}
#cb-ds article div{display:flex;align-items:center;gap:8px}
#cb-ds i{flex:none;width:8px;height:8px;border-radius:4px;background:var(--acct,#da303d)}
#cb-ds .vuot i{background:#d93025}
#cb-ds b{flex:1;min-width:0;font-size:15px;font-weight:600}
#cb-ds small{flex:none;color:var(--mut,#6f7782);font-size:13px}
#cb-ds p{margin:2px 0 0 16px;font-size:14px;color:var(--mut,#6f7782);white-space:pre-wrap}
#cb-ds .vuot p{color:var(--ink,#141415)}
#cb-toast{position:fixed;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:10000;padding:12px;border-radius:12px;background:#111;color:#fff;white-space:pre-wrap}
</style>
<div id="cb-trang" hidden><div class="h"><button id="cb-dong" aria-label="Đóng">${svg("M15 5l-7 7 7 7")}</button><b>Thông báo hoạt động</b><button id="cb-xoa" aria-label="Xoá thông báo">${svg("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5")}</button><button id="cb-tai" aria-label="Tải lại">${svg("M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5")}</button></div>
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
