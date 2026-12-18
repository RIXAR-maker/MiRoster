// METAR y TAF de un aeropuerto (ICAO) desde aviationweather.gov.
exports.handler = async (event) => {
  const id = ((event.queryStringParameters || {}).id || "").toUpperCase();
  if (!/^[A-Z]{4}$/.test(id)) return { statusCode: 400, body: "ICAO no válido" };
  try {
    const [m, t] = await Promise.all([
      fetch(`https://aviationweather.gov/api/data/metar?ids=${id}&format=raw`).then((r) => r.text()),
      fetch(`https://aviationweather.gov/api/data/taf?ids=${id}&format=raw`).then((r) => r.text()),
    ]);
    return { statusCode: 200, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "max-age=120" }, body: `METAR\n${m.trim() || "sin datos"}\n\nTAF\n${t.trim() || "sin datos"}` };
  } catch (e) {
    return { statusCode: 502, body: "No disponible" };
  }
};
