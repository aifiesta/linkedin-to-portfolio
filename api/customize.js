// Vercel serverless function — same-origin proxy to Mesh API.
//
// Why this exists: browsers block direct calls to api.meshapi.ai (CORS),
// so the page posts here instead. This function runs server-side (no CORS)
// and forwards the request to Mesh API using the key the visitor supplied.
// The key is read from a request header and used only to make this one
// call — it is never logged, stored, or persisted anywhere.
//
// Runs automatically on Vercel. For local dev use ../dev-server.mjs, which
// implements the same /api/customize route.

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: { message: "POST only" } });
    return;
  }

  const key = req.headers["x-mesh-key"];
  if (!key) {
    res.status(401).json({ error: { message: "Missing x-mesh-key header" } });
    return;
  }

  // Body may arrive already-parsed (Vercel) or as a raw stream — handle both.
  let body = req.body;
  if (body === undefined || body === null || body === "") {
    body = await new Promise((resolve) => {
      let d = "";
      req.on("data", (c) => (d += c));
      req.on("end", () => resolve(d));
    });
  } else if (typeof body === "object") {
    body = JSON.stringify(body);
  }

  try {
    const upstream = await fetch("https://api.meshapi.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + key,
      },
      body,
    });
    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", "application/json");
    res.send(text);
  } catch (e) {
    res.status(502).json({ error: { message: String((e && e.message) || e) } });
  }
};
