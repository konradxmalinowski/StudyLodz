import { CAMPUSES } from './campuses';

const LOCKED_VIEW =
  '{zoomControl:false,dragging:false,touchZoom:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,keyboard:false}';

export function campusMapHtml({ interactive }: { interactive: boolean }) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Mapa kampusów</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H" crossorigin="anonymous"/>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH" crossorigin="anonymous"></script>
  <style>
    body{margin:0;font-family:system-ui,sans-serif}
    #map{width:100%;height:100vh}
    #offline{display:none;height:100vh;box-sizing:border-box;padding:24px;align-items:center;justify-content:center;text-align:center;color:#444;background:#eef0f4}
    .pin{width:22px;height:22px;background:#4e56c0;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.35)}
  </style>
</head>
<body>
<div id="map"></div>
<div id="offline">Mapa potrzebuje internetu. Reszta aplikacji działa bez niego.</div>
<script>
  if (typeof L === 'undefined') {
    document.getElementById('map').style.display = 'none';
    document.getElementById('offline').style.display = 'flex';
  } else {
    var campuses = ${JSON.stringify(CAMPUSES)};
    var points = campuses.map(function (c) { return [c.latitude, c.longitude]; });
    var map = L.map('map', ${interactive ? '{}' : LOCKED_VIEW}).fitBounds(points, { padding: [28, 28] });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);
    var icon = L.divIcon({ html: '<div class="pin"></div>', className: '', iconSize: [28, 28], iconAnchor: [14, 14] });
    campuses.forEach(function (c) {
      L.marker([c.latitude, c.longitude], { icon: icon, title: c.name })
        .addTo(map)
        .bindPopup('<b>' + c.name + '</b><br>' + c.address);
    });
  }
</script>
</body>
</html>`;
}
