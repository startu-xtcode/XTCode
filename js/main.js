/* XTcode 下载页脚本。资源地址不在源码中明文出现，由页内 data-res 解码得到。 */
(function () {
  "use strict";

  var header = document.getElementById("header");

  /* ---------- 资源解码（安装包 / 外链均走这里） ---------- */
  var RES_KEY = "XTcode#2026";
  function res(token) {
    try {
      var raw = atob(token);
      var out = "";
      for (var i = 0; i < raw.length; i++) {
        out += String.fromCharCode(raw.charCodeAt(i) ^ RES_KEY.charCodeAt(i % RES_KEY.length));
      }
      return decodeURIComponent(escape(out));
    } catch (e) { return "#"; }
  }
  function bindRes(scope) {
    (scope || document).querySelectorAll("[data-res]").forEach(function (el) {
      var url = res(el.getAttribute("data-res"));
      if (el.tagName === "A") {
        el.setAttribute("href", url);
        if (el.getAttribute("data-ext") !== null) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
      } else {
        el.setAttribute("src", url);
      }
    });
  }

  /* ---------- 设备检测：主下载按钮直接给对应平台包 ---------- */
  var PKG = {
    "win": "MCAXHxdfDB1BW1gxIU0CBQtOU15KXzY4CkEHCk4dRUJaNzUHHEsDSl5VHQRoZlVeVlcbHQICBG5lUV1cVBsBCAAAa2EGVlxXEAUEHFMgMQ==",
    "mac-arm": "MCAXHxdfDB1BW1gxIU0CBQtOU15KXzY4CkEHCk4dRUJaNzUHHEsDSl5VHQRoZlVeVlcbHQICBG5lUV1cVBsACQMBPWxQDF1dEgADHFI1Mw==",
    "mac-intel": "MCAXHxdfDB1BW1gxIU0CBQtOU15KXzY4CkEHCk4dRUJaNzUHHEsDSl5VHQRoZlVeVlcbHQICBG5lUV1cVBsBBQAGPWRbCwFcGgQIHFI1Mw=="
  };
  function detectPlatform() {
    var ua = navigator.userAgent;
    if (/Windows/.test(ua)) return "win";
    if (/Mac OS X/.test(ua)) return isAppleSilicon() === false ? "mac-intel" : "mac-arm";
    return null;
  }
  function isAppleSilicon() {
    try {
      var c = document.createElement("canvas");
      var gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      if (!gl) return null;
      var ext = gl.getExtension("WEBGL_debug_renderer_info");
      if (!ext) return null;
      var r = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
      if (/Apple/i.test(r)) return true;
      if (/Intel|AMD|NVIDIA/i.test(r)) return false;
      return null;
    } catch (e) { return null; }
  }
  var os = detectPlatform();
  if (os && PKG[os]) document.getElementById("heroPrimary").setAttribute("href", res(PKG[os]));

  bindRes();

  /* ---------- 桌面端更新清单：免登录 manifest 接口 ---------- */
  var API = "MCAXHxdfDB1RWxgrIAIdEBBCWx5RWTV7Ah8NSlUDH0BTNDECHAEWDFdcV1UsJgwBSwhCXFlUUysg";
  (function loadChangelog() {
    var meta = document.getElementById("changelogMeta");
    var notes = document.getElementById("changelogNotes");
    function fail(msg) {
      if (meta) meta.textContent = "暂时无法获取版本信息，可前往系统内查看更新说明";
      if (notes) notes.innerHTML = '<p class="download-changelog-module__error">' + msg + "</p>";
    }
    if (!meta || !notes) return;
    fetch(res(API) + "?platform=windows-x86_64&channel=1")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (m) {
        if (!m || !m.version || m.version === "0.0.0") { fail("当前无已发布的桌面端版本"); return; }
        var d = m.releaseDate ? new Date(m.releaseDate) : null;
        meta.textContent = "最新版本 v" + m.version + (d ? " · 发布于 " + d.toLocaleDateString("zh-CN") : "") + " · 支持 Windows / macOS / Linux";
        var lines = String(m.releaseNotes || "").split(/\r?\n/).map(function (s) { return s.replace(/^[-*]\s*/, "").trim(); }).filter(Boolean);
        if (!lines.length) { notes.innerHTML = '<p class="download-changelog-module__error">本版本暂无详细更新说明</p>'; return; }
        var list = document.createElement("ul");
        lines.forEach(function (s) {
          var li = document.createElement("li");
          li.textContent = s;
          list.appendChild(li);
        });
        notes.innerHTML = "";
        notes.appendChild(list);
      })
      .catch(function () { fail("更新服务器暂时不可用，请稍后重试"); });
  })();

  /* ---------- header 滚动状态 ---------- */
  function onScroll() { header.classList.toggle("download-header--scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 移动端菜单 ---------- */
  var menuToggle = document.getElementById("menuToggle");
  menuToggle.addEventListener("click", function () {
    var open = header.classList.toggle("download-header--menu-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("mobileMenu").addEventListener("click", function (e) {
    if (e.target.closest("a")) header.classList.remove("download-header--menu-open");
  });

  /* ---------- hero 平台下拉 ---------- */
  var ddBtn = document.getElementById("heroDropdownBtn");
  var ddMenu = document.getElementById("heroDropdown");
  function closeDropdown() { ddMenu.hidden = true; ddBtn.setAttribute("aria-expanded", "false"); }
  ddBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = ddMenu.hidden;
    ddMenu.hidden = !open;
    ddBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) { if (!ddMenu.hidden && !ddMenu.contains(e.target)) closeDropdown(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDropdown(); });

  /* ---------- 场景 tab ---------- */
  var tabsWrap = document.getElementById("taskTabs");
  var tabs = Array.prototype.slice.call(tabsWrap.querySelectorAll(".download-task-module__tab"));
  var progress = document.getElementById("taskProgress");
  var previews = Array.prototype.slice.call(document.querySelectorAll(".download-task-module__preview-image"));

  function activateTab(idx) {
    tabs.forEach(function (t, i) {
      var on = i === idx;
      t.classList.toggle("download-task-module__tab--active", on);
      t.setAttribute("aria-selected", String(on));
    });
    previews.forEach(function (p, i) { p.setAttribute("aria-hidden", String(i !== idx)); });
    moveProgress(idx);
  }
  function moveProgress(idx) {
    var t = tabs[idx];
    if (!t) return;
    progress.style.height = t.offsetHeight + "px";
    progress.style.transform = "translateY(" + t.offsetTop + "px)";
    progress.style.opacity = "1";
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { activateTab(i); });
  });
  moveProgress(0);
  window.addEventListener("resize", function () {
    var active = tabs.findIndex(function (t) { return t.classList.contains("download-task-module__tab--active"); });
    moveProgress(active < 0 ? 0 : active);
  });

  /* ---------- FAQ ---------- */
  document.querySelectorAll(".download-faq-module__question").forEach(function (q) {
    q.addEventListener("click", function () {
      var open = q.getAttribute("aria-expanded") === "true";
      q.setAttribute("aria-expanded", String(!open));
      q.closest(".download-faq-module__item").querySelector(".download-faq-module__answer").hidden = open;
    });
  });

  /* ---------- 入场动效 ---------- */
  var targets = document.querySelectorAll(
    ".download-task-module__heading, .download-task-module__content, " +
    ".download-best-practices-module__heading, .download-best-practices-module__item, " +
    ".download-access-module__heading, .download-access-module__card, " +
    ".download-comparison-module__heading, .download-comparison-module__table-shell, " +
    ".download-pricing-module__heading, .download-pricing-module__cards, " +
    ".download-faq-module__heading-group, .download-faq-module__items, " +
    ".download-cta-module__content"
  );
  Array.prototype.forEach.call(targets, function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }
})();
