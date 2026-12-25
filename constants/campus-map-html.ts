import { CAMPUSES } from './campuses';

const MAPLIBRE = 'https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl';

export function campusMapHtml({ interactive }: { interactive: boolean }) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Mapa kampusów</title>
  <link rel="stylesheet" href="${MAPLIBRE}.css" integrity="sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK" crossorigin="anonymous"/>
  <script src="${MAPLIBRE}.js" integrity="sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF" crossorigin="anonymous"></script>
  <style>
    body{margin:0;font-family:system-ui,sans-serif}
    #map{width:100%;height:100vh}
    #offline{display:none;height:100vh;box-sizing:border-box;padding:24px;align-items:center;justify-content:center;text-align:center;color:#444;background:#eef0f4}
    .pin{box-sizing:border-box;width:28px;height:28px;padding:0;background:#4e56c0;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.35)}
    .maplibregl-popup-content{font-size:14px;line-height:1.4;color:#222}
  </style>
</head>
<body>
<div id="map"></div>
<div id="offline">Mapa potrzebuje internetu. Reszta aplikacji działa bez niego.</div>
<script>
  function showOffline() {
    document.getElementById('map').style.display = 'none';
    document.getElementById('offline').style.display = 'flex';
  }
  if (typeof maplibregl === 'undefined') {
    showOffline();
  } else {
    var campuses = ${JSON.stringify(CAMPUSES)};
    var bounds = new maplibregl.LngLatBounds();
    campuses.forEach(function (c) { bounds.extend([c.longitude, c.latitude]); });
    var map = new maplibregl.Map({
      container: 'map',
      style: 'https://tiles.openfreemap.org/styles/bright',
      bounds: bounds,
      fitBoundsOptions: { padding: 36 },
      interactive: ${interactive},
      attributionControl: { compact: false }
    });
    var styleLoaded = false;
    map.once('styledata', function () { styleLoaded = true; });
    map.on('error', function () { if (!styleLoaded) showOffline(); });
    ${interactive ? "map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');" : ''}
    campuses.forEach(function (c) {
      var pin = document.createElement('div');
      pin.className = 'pin';
      pin.title = c.name;
      var marker = new maplibregl.Marker({ element: pin }).setLngLat([c.longitude, c.latitude]);
      ${interactive ? "marker.setPopup(new maplibregl.Popup({ offset: 18 }).setHTML('<b>' + c.name + '</b><br>' + c.address));" : ''}
      marker.addTo(map);
    });
  }
</script>
</body>
</html>`;
}
