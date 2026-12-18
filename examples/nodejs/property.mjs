// Reality.sk Property API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node property.mjs

const params = new URLSearchParams({
  "query": "https://www.reality.sk/pozemky/na-predaj-pravidelny-obdlznikovy-pozemok-s-vymerou-404-m2-v-obci-velky-biel-priamo-pri-bielskom-jazere/JuOWhZ3wvmS/",
});

const response = await fetch(`https://api.piloterr.com/v2/realitysk/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
