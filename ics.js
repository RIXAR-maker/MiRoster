// Proxy de solo lectura: descarga el calendario publicado de iCloud (el navegador no puede por CORS).
// No guarda nada ni registra el enlace. Solo acepta enlaces publicados de iCloud.
exports.handler = async (event) => {
  try {
    let u = (event.queryStringParameters || {}).u || "";
    u = u.replace(/^webcal:\/\//i, "https://");
    const url = new URL(u);
    if (url.protocol !== "https:" || !/^p\d+-caldav\.icloud\.com$/.test(url.hostname) || !url.pathname.startsWith("/published/"))
      return { statusCode: 400, body: "Enlace no válido" };
    const r = await fetch(url.toString());
    const body = await r.text();
    if (!body.includes("BEGIN:VCALENDAR")) return { statusCode: 502, body: "Respuesta inesperada" };
    return { statusCode: 200, headers: { "content-type": "text/calendar; charset=utf-8", "cache-control": "no-store" }, body };
  } catch (e) {
    return { statusCode: 400, body: "Error" };
  }
};
