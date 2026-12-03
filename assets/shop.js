/* TikTok Shop-Links: Am Computer zeigt TikTok den Shop im Browser nicht an (Seite "404").
   Deshalb oeffnet sich am Computer ein Fenster mit QR-Code fuers Handy; am Handy geht der Link direkt in die TikTok-App. */
(function () {
  var me = document.currentScript;
  var ua = navigator.userAgent || "";
  var mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  if (mobile || typeof HTMLDialogElement !== "function") return;
  var en = (document.documentElement.lang || "de").slice(0, 2) === "en";
  var t = en ? {
    title: "Our shop lives in the TikTok app",
    body: "TikTok does not show shops in a desktop browser. Scan the QR code with your phone and the FBbag shop opens straight in the TikTok app.",
    copy: "Copy link", copied: "Link copied", close: "Close", alt: "QR code for the FBbag shop on TikTok"
  } : {
    title: "Unser Shop läuft in der TikTok-App",
    body: "Im Browser am Computer zeigt TikTok keine Shops an. Scannen Sie den QR-Code mit dem Handy – dann öffnet sich der FBbag-Shop direkt in der TikTok-App.",
    copy: "Link kopieren", copied: "Link kopiert", close: "Schließen", alt: "QR-Code zum FBbag-Shop auf TikTok"
  };
  var qr = new URL("img/tiktok-shop-qr.svg", me && me.src ? me.src : location.href).href;
  var dlg, href = "";
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "shop-dialog";
    dlg.setAttribute("aria-labelledby", "shop-dialog-title");
    dlg.innerHTML =
      '<h2 id="shop-dialog-title"></h2><img width="220" height="220" alt=""><p></p>' +
      '<div class="shop-dialog-actions"><button type="button" class="btn btn-primary btn-small" data-copy></button>' +
      '<button type="button" class="btn btn-ghost btn-small" data-close></button></div>';
    dlg.querySelector("h2").textContent = t.title;
    dlg.querySelector("p").textContent = t.body;
    var img = dlg.querySelector("img"); img.src = qr; img.alt = t.alt;
    var copy = dlg.querySelector("[data-copy]"); copy.textContent = t.copy;
    var close = dlg.querySelector("[data-close]"); close.textContent = t.close;
    copy.addEventListener("click", function () {
      if (navigator.clipboard) navigator.clipboard.writeText(href).then(function () { copy.textContent = t.copied; }, function () {});
    });
    close.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
    document.body.appendChild(dlg);
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href*="vt.tiktok.com"], a[href*="tiktok.com/view/product"]');
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    ev.preventDefault();
    if (!dlg) build();
    href = a.href;
    dlg.querySelector("[data-copy]").textContent = t.copy;
    dlg.showModal();
  });
})();
