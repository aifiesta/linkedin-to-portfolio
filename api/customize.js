// Vercel serverless function — server-side proxy to Mesh API.
//
// The page posts the chat-completions payload here; this function attaches
// the Mesh API key (stored as the MESH_API_KEY environment variable) and
// forwards the request. The key is never sent to or exposed in the browser.
//
// Set the key in Vercel → Project → Settings → Environment Variables
// (MESH_API_KEY), or locally in a .env file (see dev-server.mjs).

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: { message: "POST only" } });
    return;
  }

  const key = process.env.MESH_API_KEY;
  if (!key) {
    res.status(500).json({
      error: { message: "Server is not configured: MESH_API_KEY is missing." },
    });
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
