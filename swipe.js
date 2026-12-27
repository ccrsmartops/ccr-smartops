/* Vuốt từ mép trái sang phải để quay lại (giống iPhone) */
(function () {
  const $ = id => document.getElementById(id);
  const thay = el => !!el && !el.hidden && el.getClientRects().length > 0;
  const bam = el => thay(el) && (el.click(), true);

  // nhớ các mục đã đi qua
  const lichSu = [], goc = window.show;
  let dangLui = false, mucHienTai = document.querySelector("main > .view:not([hidden])")?.id.slice(2) || "home";
  window.show = function (k) {
    goc(k);
    const moi = document.querySelector("main > .view:not([hidden])")?.id.slice(2);
    if (moi && moi !== mucHienTai) {
      if (!dangLui) lichSu.push(mucHienTai);
      mucHienTai = moi;
    }
  };

  function quayLai() {
    // 1. bảng đang mở đè lên trên (xét từ lớp trên cùng)
    for (const [bang, nut] of [["cpw", "cpx"], ["auth", "cx"], ["ccrchat-cp", "ccrchat-cx"], ["cb-trang", "cb-dong"],
      ["kh-full", "kh-fx"], ["kh-up", "kh-upx"], ["kh-view", "kh-x"], ["srch", "srx"], ["drawer", "ov"]])
      if (thay($(bang))) return $(nut).click();
    // 2. trang con bên trong mục đang xem
    const khung = document.querySelector("main > .view:not([hidden]) iframe");
    try {
      const d = khung.contentDocument;
      const sheet = [...d.querySelectorAll(".ccr-sheet-bg")].pop();
      if (sheet) return sheet.remove();
      const fs = d.getElementById("syFs");
      if (fs && !fs.hidden) return d.getElementById("fsX").click();
      if (bam(d.getElementById("bk"))) return;
      // trang con của Quy trình không có nút ← thì về trang đầu Quy trình
      const h = d.location.hash;
      if (mucHienTai === "qt" && h && h !== "#home") return void (d.location.hash = "home");
    } catch (e) {}
    if (mucHienTai === "qtr" && bam($("qback"))) return;
    // 3. mục trước đó
    if (mucHienTai === "home") return;
    dangLui = true;
    window.show(lichSu.pop() || "home");
    dangLui = false;
  }

  // gắn cử chỉ vào trang chính và mọi khung con
  function gan(doc, lechTrai) {
    if (!doc.ccrVuot) {
      doc.ccrVuot = true;
      let p = null;
      doc.addEventListener("touchstart", e => {
        const t = e.touches[0], x = t.clientX + lechTrai();
        p = e.touches.length === 1 && x < 35 ? { x: t.clientX, y: t.clientY, luc: Date.now() } : null;
        // chặn cử chỉ lùi của Safari để không lùi 2 lần
        if (p && x < 20 && e.cancelable && !e.target.closest("button,a,input,select,textarea,label")) e.preventDefault();
      }, { capture: true, passive: false });
      doc.addEventListener("touchend", e => {
        if (!p) return;
        const t = e.changedTouches[0], dx = t.clientX - p.x, dy = Math.abs(t.clientY - p.y), ms = Date.now() - p.luc;
        p = null;
        if (dx > 70 && dy < dx * 0.6 && ms < 800) { e.preventDefault(); e.stopPropagation(); quayLai(); }
      }, { capture: true, passive: false });
    }
    doc.querySelectorAll("iframe").forEach(f => {
      try { if (f.contentDocument) gan(f.contentDocument, () => lechTrai() + f.getBoundingClientRect().left); } catch (e) {}
    });
  }
  const quet = () => gan(document, () => 0);
  quet(); setInterval(quet, 600);
})();
