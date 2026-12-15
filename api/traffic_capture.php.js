export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://bloxchase.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST" && req.method !== "GET") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const parseBool = (val, fallback) => {
    if (val === true || val === "true" || val === "1") return true;
    if (val === false || val === "false" || val === "0") return false;
    return fallback;
  };

  let payload = {};
  if (req.body && typeof req.body === "object") {
    payload = req.body;
  } else if (typeof req.body === "string" && req.body.trim()) {
    try {
      payload = JSON.parse(req.body);
    } catch {
      payload = { raw: req.body };
    }
  }

  const ok = parseBool(req.query.ok, true);
  const debug = parseBool(req.query.debug, false);

  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "Thu, 19 Nov 1981 08:52:00 GMT");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (debug) {
    return res.status(200).json({
      ok,
      received: {
        action: payload.action || null,
        url: payload.url || null,
        ref: payload.ref || null
      }
    });
  }

  return res.status(200).json({ ok });
}
