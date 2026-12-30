/* 更新日志页：从 manifest 接口拉取稳定版 + 预览版，合并为版本时间线 */
(function () {
  "use strict";

  var API = "MCAXHxdfDB1RWxgrIAIdEBBCWx5RWTV7Ah8NSlUDH0BTNDECHAEWDFdcV1UsJgwBSwhCXFlUUysg";
  var KEY = "XTcode#2026";
  function res(token) {
    try {
      var raw = atob(token);
      var out = "";
      for (var i = 0; i < raw.length; i++) {
        out += String.fromCharCode(raw.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length));
      }
      return decodeURIComponent(escape(out));
    } catch (e) { return "#"; }
  }

  var wrap = document.getElementById("changelogTimeline");
  var fail = document.getElementById("changelogFail");
  if (!wrap) return;

  var api = res(API);
  var platforms = ["windows-x86_64", "darwin-aarch64", "linux-x86_64"];
  var channels = ["1", "3"];
  var jobs = [];
  platforms.forEach(function (p) {
    channels.forEach(function (c) {
      jobs.push(fetch(api + "?platform=" + p + "&channel=" + c).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }));
    });
  });

  Promise.all(jobs).then(function (results) {
    var byVersion = {};
    var order = [];
    var channelOf = {};
    var channelRank = { stable: 0, preview: 1 };

    results.forEach(function (m, idx) {
      if (!m || !m.version || m.version === "0.0.0" || !m.releaseNotes) return;
      var ch = channels[Math.floor(idx / platforms.length)] === "1" ? "stable" : "preview";
      if (!byVersion[m.version]) {
        byVersion[m.version] = m;
        channelOf[m.version] = ch;
        order.push(m.version);
      } else {
        // 同版本多平台：合并各平台产物
        var merged = byVersion[m.version];
        (m.files || []).forEach(function (f) {
          if (!(merged.files || []).some(function (x) { return x.url === f.url; })) {
            (merged.files = merged.files || []).push(f);
          }
        });
        // 任一渠道有正式版，就按正式版算
        if (ch === "stable") channelOf[m.version] = "stable";
      }
    });

    if (!order.length) {
      while (wrap.firstChild) wrap.removeChild(wrap.firstChild);
      if (fail) fail.hidden = false;
      return;
    }

    // 每个版本选一个代表平台（notes 全平台一致），收集产物格式
    var items = order.map(function (v) {
      var m = byVersion[v];
      var d = m.releaseDate ? new Date(m.releaseDate) : null;
      var exts = {};
      (m.files || []).forEach(function (f) {
        var ext = (f.url.match(/\.(exe|dmg|AppImage|deb|rpm|zip)$/i) || ["", f.url.split(".").pop()])[1].toLowerCase();
        exts[ext] = true;
      });
      var lines = String(m.releaseNotes || "").split(/\r?\n/).map(function (s) { return s.replace(/^[-*]\s*/, "").trim(); }).filter(Boolean);
      return {
        version: v,
        date: d,
        channel: channelOf[v],
        exts: Object.keys(exts),
        lines: lines
      };
    }).sort(function (a, b) {
      return (b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0) || b.version.localeCompare(a.version);
    });

    while (wrap.firstChild) wrap.removeChild(wrap.firstChild);
    items.forEach(function (item, i) {
      var entry = document.createElement("article");
      entry.className = "changelog-entry";

      var rail = document.createElement("div");
      rail.className = "changelog-entry__rail";
      var dot = document.createElement("span");
      dot.className = "changelog-entry__dot" + (i === 0 ? " changelog-entry__dot--current" : "");
      rail.appendChild(dot);
      entry.appendChild(rail);

      var head = document.createElement("div");
      head.className = "changelog-entry__head";
      var ver = document.createElement("h2");
      ver.className = "changelog-entry__version";
      ver.textContent = "v" + item.version;
      head.appendChild(ver);
      var badge = document.createElement("span");
      badge.className = "changelog-entry__badge" + (item.channel === "preview" ? " changelog-entry__badge--preview" : "");
      badge.textContent = item.channel === "preview" ? "预览版" : "正式版";
      head.appendChild(badge);
      if (i === 0) {
        var latest = document.createElement("span");
        latest.className = "changelog-entry__latest";
        latest.textContent = "最新";
        head.appendChild(latest);
      }
      entry.appendChild(head);

      var meta = document.createElement("p");
      meta.className = "changelog-entry__meta";
      var dateTxt = item.date ? item.date.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" }) : "";
      meta.textContent = dateTxt + (item.exts.length ? " · " + item.exts.map(function (e) { return "." + e; }).join(" / ") : "");
      entry.appendChild(meta);

      var list = document.createElement("ul");
      list.className = "changelog-entry__list";
      item.lines.forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        list.appendChild(li);
      });
      entry.appendChild(list);

      wrap.appendChild(entry);
    });
  }).catch(function () {
    if (fail) fail.hidden = false;
    var l = wrap.querySelector(".changelog-timeline__loading");
    if (l) l.hidden = true;
  });
})();
