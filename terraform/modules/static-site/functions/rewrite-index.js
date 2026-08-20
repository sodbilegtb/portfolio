/**
 * Next.js exportiert mit trailingSlash: true die Struktur
 *   /index.html, /de/index.html, /404.html
 * CloudFront liefert bei /de/ aber nichts aus, weil S3 als reine Origin
 * kein Verzeichnis-Listing macht. Diese Funktion hängt index.html an.
 *
 * Läuft als Viewer-Request-Function direkt an der Edge (~0,1 ms).
 */
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // /de/  ->  /de/index.html
  if (uri.charAt(uri.length - 1) === "/") {
    request.uri = uri + "index.html";
    return request;
  }

  // /de   ->  /de/index.html   (nur wenn keine Dateiendung vorhanden ist)
  var lastSegment = uri.substring(uri.lastIndexOf("/") + 1);
  if (lastSegment.indexOf(".") === -1) {
    request.uri = uri + "/index.html";
  }

  return request;
}
