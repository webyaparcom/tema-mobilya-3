if (page["text"] != undefined) {
  html = html.replace(new RegExp("{{text}}", "g"), page["text"][json.lang]);
} else {
  html = html.replace(new RegExp("{{text}}", "g"), "");
}
html = html.replace(
  new RegExp("{{img}}", "g"),
  "/img/" + json["id"] + "/" + json.desing["img"],
);

/* Kırık taraması #1 (3 Ara 2026, g-20261203-9dd0): kök <a href="--externalUrl--" target="_blank">; externalUrl boşken
   href="" basılıyordu → «zoom_in_map» aynı sayfayı yeni sekmede açan hedefsiz bağlantı (tema taramasında 298 ölü düğme).
   Boşsa desing.address / setting.address'ten Google Haritalar araması türet; adres de yoksa kökü bağlantısız <div> yap.
   Dolu externalUrl'de HTML değişmez. */
(function () {
  function m2Pick(v) {
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    return v[json.lang] != null ? String(v[json.lang]) : (v.tr != null ? String(v.tr) : (v.en != null ? String(v.en) : ""));
  }
  var d = json.desing || {};
  var dis = m2Pick(d.externalUrl).trim();
  if (dis) return;
  var ayar = webmakerdata && webmakerdata.setting ? webmakerdata.setting : {};
  var adres = m2Pick(d.address).trim() || m2Pick(ayar.address).trim();
  if (adres) {
    html = html.replace('href="--externalUrl--"', 'href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(adres) + '" rel="noopener"');
    return;
  }
  html = html.replace(/<a href="--externalUrl--" target="_blank"/, '<div role="img" aria-label="map" style="cursor:default"');
  var son = html.lastIndexOf("</a>");
  if (son >= 0) html = html.slice(0, son) + "</div>" + html.slice(son + 4);
})();
