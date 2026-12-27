/* Vuốt từ mép trái sang phải để quay lại, trang trước hiện dần (giống iPhone) */
(function () {
  const $ = id => document.getElementById(id);
  const thay = el => !!el && !el.hidden && el.getClientRects().length > 0;
  const bam = el => thay(el) && (el.click(), true);

  // nhớ các mục đã đi qua
  const lichSu = [], goc = window.show;
  let dangLui = false, mucHienTai = document.querySelector("main > .view:not([hidden])")?.id.slice(2) || "home";
  window.show = function (k) {
    if (dang && !dang.dangXong) huy();
    // trả lại hiệu ứng mở trang cho các mục đang ẩn
    document.querySelectorAll("main > .view[hidden]").forEach(v => v.style.animation = "");
    goc(k);
    const moi = document.querySelector("main > .view:not([hidden])")?.id.slice(2);
    if (moi && moi !== mucHienTai) {
      if (!dangLui) lichSu.push(mucHienTai);
      mucHienTai = moi;
    }
  };

  const EM = "cubic-bezier(.32,.72,0,1)";
  const MS = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 320;
  const chup = new WeakMap(); // ảnh chụp các trang con đã đi qua, theo từng khung

  // chụp trang con trước khi khung đổi sang trang khác
  function theoDoi(khung) {
    const w = khung.contentWindow;
    if (w.ccrChup) return;
    w.ccrChup = true;
    const ds = [];
    chup.set(khung.contentDocument, ds);
    let nay = w.location.hash || "#home";
    // popstate chạy ngay khi đổi hash, trước lúc trang được vẽ lại
    w.addEventListener("popstate", () => {
      const cu = nay, moi = w.location.hash || "#home";
      if (cu === moi) return;
      nay = moi;
      if (ds.length && ds[ds.length - 1].hash === moi) return void ds.pop();
      const goc = w.document.documentElement.cloneNode(true);
      goc.querySelectorAll("script").forEach(x => x.remove());
      ds.push({ hash: cu, y: w.scrollY, html: "<!DOCTYPE html>" + goc.outerHTML });
      if (ds.length > 12) ds.shift();
    });
  }

  // xác định vuốt lúc này sẽ quay về đâu
  function dich() {
    // 1. bảng đang mở đè lên trên
    for (const [bang, nut] of [["cpw", "cpx"], ["auth", "cx"], ["ccrchat-cp", "ccrchat-cx"], ["cb-trang", "cb-dong"],
      ["kh-full", "kh-fx"], ["kh-up", "kh-upx"], ["kh-view", "kh-x"], ["srch", "srx"], ["drawer", "ov"]]) {
      const el = $(bang);
      if (thay(el)) return {
        keo: bang === "drawer" ? el.querySelector("nav") : el,
        mo: bang === "drawer" ? $("ov") : null,
        lam: () => $(nut).click()
      };
    }
    const view = document.querySelector("main > .view:not([hidden])");
    const khung = view && view.querySelector("iframe");
    // 2. trang con bên trong mục đang xem
    try {
      const d = khung.contentDocument;
      const sheet = [...d.querySelectorAll(".ccr-sheet-bg")].pop();
      if (sheet) return { keo: sheet, lam: () => sheet.remove() };
      const fs = d.getElementById("syFs");
      if (fs && !fs.hidden) return { keo: fs, lam: () => d.getElementById("fsX").click() };
      const bk = d.getElementById("bk"), anh = (chup.get(d) || []).slice(-1)[0];
      if (thay(bk)) return { keo: khung, anh, lam: () => bk.click() };
      const h = d.location.hash;
      if (mucHienTai === "qt" && h && h !== "#home") return { keo: khung, anh, lam: () => { d.location.hash = "home"; } };
    } catch (e) {}
    if (mucHienTai === "qtr" && thay($("qback"))) return { keo: view, lam: () => $("qback").click() };
    // 3. mục trước đó
    if (mucHienTai === "home") return null;
    const k = lichSu[lichSu.length - 1] || "home";
    return {
      keo: view, truoc: $("v-" + k),
      lam: () => { lichSu.pop(); dangLui = true; window.show(k); dangLui = false; }
    };
  }

  let dang = null; // cử chỉ đang diễn ra

  function batDau() {
    const c = dich();
    if (!c || !c.keo) return null;
    const el = c.keo, cha = el.parentElement, win = el.ownerDocument.defaultView;
    c.cu = el.style.cssText;
    c.rong = el.getBoundingClientRect().width || innerWidth;
    el.style.animation = "none";
    el.style.transition = "none";
    el.style.willChange = "transform";
    el.style.boxShadow = "-12px 0 32px rgba(0,0,0,.28)";

    // lớp nằm dưới: trang trước
    let duoi = null;
    if (c.truoc) {
      duoi = c.truoc;
      c.cuDuoi = duoi.style.cssText;
      duoi.style.animation = "none";
      duoi.style.background = "var(--bg)";
      duoi.style.zIndex = 1;
      duoi.hidden = false;
    } else if (!c.mo && (el.tagName === "IFRAME" || el.classList.contains("view"))) {
      duoi = document.createElement(c.anh ? "iframe" : "div");
      duoi.className = "ccr-duoi";
      duoi.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;z-index:1;pointer-events:none;background:var(--bg)";
      if (c.anh) {
        duoi.setAttribute("sandbox", "allow-same-origin");
        duoi.onload = () => duoi.contentWindow.scrollTo(0, c.anh.y);
        duoi.srcdoc = c.anh.html.replace("</head>", "<style>*{animation:none!important;transition:none!important}</style></head>");
      }
      cha.appendChild(duoi);
      c.tam = duoi;
    }
    if (duoi) {
      if (win.getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.zIndex = 3;
      el.style.background = "var(--bg)";
      // lớp tối phủ lên trang trước, nhạt dần theo ngón tay
      c.toi = document.createElement("div");
      c.toi.style.cssText = "position:absolute;inset:0;background:#000;z-index:2;pointer-events:none";
      (c.truoc ? el.parentElement : cha).appendChild(c.toi);
      c.duoi = duoi;
    }
    return c;
  }

  // vẽ vị trí theo tỉ lệ p (0 → 1)
  function ve(c, p, muot) {
    const t = muot ? `${MS}ms ${EM}` : "0ms";
    c.keo.style.transition = `transform ${t}`;
    c.keo.style.transform = `translate3d(${p * c.rong}px,0,0)`;
    if (c.duoi) {
      c.duoi.style.transition = `transform ${t}`;
      c.duoi.style.transform = `translate3d(${(p - 1) * 30}%,0,0)`;
      c.toi.style.transition = `opacity ${t}`;
      c.toi.style.opacity = .22 * (1 - p);
    }
    if (c.mo) { c.mo.style.animation = "none"; c.mo.style.transition = `opacity ${t}`; c.mo.style.opacity = 1 - p; }
  }

  // trả màn hình về bình thường (chỉ chạy một lần cho mỗi cử chỉ)
  function don(c, lui) {
    if (c.daDon) return;
    c.daDon = true;
    c.keo.style.cssText = c.cu;
    // không chạy lại hiệu ứng mở trang
    if (c.keo.tagName === "IFRAME" || c.keo.classList.contains("view")) c.keo.style.animation = "none";
    if (c.truoc) {
      c.truoc.style.cssText = c.cuDuoi;
      c.truoc.style.animation = "none";
      if (!lui && c.truoc.id.slice(2) !== mucHienTai) c.truoc.hidden = true;
    }
    if (c.tam) c.tam.remove();
    if (c.toi) c.toi.remove();
    if (c.mo) c.mo.style.cssText = "";
    if (dang === c) dang = null;
  }

  function ketThuc(c, lui) {
    c.dangXong = true;
    ve(c, lui ? 1 : 0, true);
    setTimeout(() => {
      try { if (lui) c.lam(); }
      // chờ trang con vẽ xong rồi mới dọn, tránh chớp hình
      finally { setTimeout(() => don(c, lui), lui && c.tam ? 90 : 0); }
    }, MS);
  }

  let huyCuChi = null; // hủy cử chỉ đang kéo dở
  const huy = () => { if (huyCuChi) huyCuChi(); };
  document.addEventListener("visibilitychange", huy);
  addEventListener("pagehide", huy);

  // gắn cử chỉ vào trang chính và mọi khung con
  function gan(doc, lechTrai) {
    if (!doc.ccrVuot) {
      doc.ccrVuot = true;
      let p = null, nguon = null;

      // nghe ngay trên phần tử được chạm: nếu trang vẽ lại và xóa nó,
      // sự kiện thả tay vẫn về đúng chỗ
      const go = () => {
        if (!nguon) return;
        nguon.removeEventListener("touchmove", keo);
        nguon.removeEventListener("touchend", tha);
        nguon.removeEventListener("touchcancel", tha);
        nguon = null;
      };

      const keo = e => {
        if (!p) return;
        if (e.touches.length > 1) return huy(); // thêm ngón thứ hai thì bỏ
        const t = e.touches[0], dx = t.screenX - p.x, dy = Math.abs(t.screenY - p.y);
        if (!p.c) {
          if (dy > 10 && dy > dx) return void (p = null); // đang cuộn dọc
          if (dx < 8) return;
          const c = batDau();
          if (!c) return void (p = null);
          p.c = dang = c;
          huyCuChi = () => { huyCuChi = null; p = null; go(); don(c, false); };
        }
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        p.v = (t.screenX - p.truocX) / Math.max(1, e.timeStamp - p.luc);
        p.truocX = t.screenX; p.luc = e.timeStamp;
        p.p = Math.min(1, Math.max(0, dx / p.c.rong));
        ve(p.c, p.p, false);
      };

      const tha = e => {
        go();
        if (!p) return;
        const q = p; p = null;
        if (!q.c) return;
        huyCuChi = null;
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        const nhanh = e.timeStamp - q.luc < 100;
        const lui = e.type === "touchend" && ((q.p > .4 && !(nhanh && q.v < -.3)) || (nhanh && q.v > .4));
        ketThuc(q.c, lui);
      };

      doc.addEventListener("touchstart", e => {
        huy(); // cử chỉ trước bị mất sự kiện thả tay thì dọn ngay
        const t = e.touches[0], x = t.clientX + lechTrai();
        p = !dang && e.touches.length === 1 && x < 35 ? { x: t.screenX, y: t.screenY, truocX: t.screenX, luc: e.timeStamp, v: 0, c: null } : null;
        if (!p) return;
        // chặn cử chỉ lùi của Safari để không lùi 2 lần
        if (x < 20 && e.cancelable && !e.target.closest("button,a,input,select,textarea,label")) e.preventDefault();
        go();
        nguon = e.target;
        nguon.addEventListener("touchmove", keo, { passive: false });
        nguon.addEventListener("touchend", tha, { passive: false });
        nguon.addEventListener("touchcancel", tha, { passive: false });
      }, { capture: true, passive: false });
    }
    doc.querySelectorAll("iframe:not(.ccr-duoi)").forEach(f => {
      try {
        if (f.contentDocument) { theoDoi(f); gan(f.contentDocument, () => lechTrai() + f.getBoundingClientRect().left); }
      } catch (e) {}
    });
  }
  const quet = () => gan(document, () => 0);
  quet(); setInterval(quet, 600);
})();
