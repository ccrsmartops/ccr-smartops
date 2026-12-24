import "./config.js";
const V = "https://www.gstatic.com/firebasejs/13.5.0/firebase-";
const auth = () => window.ccrAuth?.() || {};
const name = () => window.findUser?.(auth().mnv)?.fullName || auth().mnv;

document.body.insertAdjacentHTML("beforeend", `
<style>
#cb{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9998;border:0;border-radius:28px;padding:14px 18px;background:#0068ff;color:#fff;font-size:16px}
#cp{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#fff);color:var(--ink,#111);padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#cp[hidden],#cb[hidden]{display:none}
#cp div.r,#cp form{display:flex;gap:8px;padding:10px}
#cl{flex:1;overflow:auto;padding:0 12px}#cl p{white-space:pre-wrap;overflow-wrap:anywhere}
#ct{flex:1;min-width:0;font-size:16px;padding:10px}#cp button{padding:10px}
</style>
<button id="cb" hidden>Chat nhóm</button>
<div id="cp" hidden><div class="r"><button id="cx">Đóng</button><button id="cn">Bật thông báo</button></div>
<div id="cs" role="status"></div><div id="cl"></div>
<form id="cf"><input id="ct" maxlength="1000" placeholder="Nhập tin nhắn" autocomplete="off"><button>Gửi</button></form></div>`);
const $ = id => document.getElementById(id);
let last = 0, busy = false, owner = "", fid = localStorage.getItem("chat_fid");

async function api(body) {
  const r = await (await fetch(self.CHAT_URL, { method: "POST",
    body: JSON.stringify({ ...auth(), ...body }) })).json();
  if (r.error) throw new Error(r.error);
  return r;
}
async function load() {
  if (busy || $("cp").hidden) return;
  busy = true;
  try {
    const { items } = await api({ action: "list", after: last });
    for (const m of items) {
      const p = document.createElement("p");
      p.textContent = m.name + ": " + m.text;
      $("cl").append(p); last = m.id;
    }
    if (items.length) $("cl").scrollTop = $("cl").scrollHeight;
    $("cs").textContent = "";
  } catch (e) { $("cs").textContent = e.message; }
  busy = false;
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
$("cb").onclick = () => { $("cp").hidden = false; load(); };
$("cx").onclick = () => $("cp").hidden = true;
$("cn").onclick = async () => {
  try {
    if (await Notification.requestPermission() !== "granted") throw new Error("Bạn chưa cho phép thông báo");
    await push(); $("cs").textContent = "Đã bật thông báo";
  } catch (e) { $("cs").textContent = "Lỗi: " + e.message; }
};
$("cf").onsubmit = async e => {
  e.preventDefault();
  const text = $("ct").value.trim();
  if (!text) return;
  $("ct").value = "";
  try { await api({ action: "send", text, name: name() }); await load(); }
  catch (err) { $("ct").value = text; $("cs").textContent = err.message; }
};
function sync() {
  const now = auth().mnv || "";
  $("cb").hidden = !now;
  if (now === owner) return;
  if (!now && fid) api({ action: "off", fid }).catch(() => {});
  owner = now; last = 0; $("cl").textContent = ""; $("cp").hidden = true;
  if (now && window.Notification?.permission === "granted") push().catch(console.warn);
}
setInterval(sync, 1000);
setInterval(load, 10000);
