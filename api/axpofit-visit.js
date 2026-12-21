// Phone alert (ntfy) when someone leaves /download-axpofit-app for the App Store or Google Play.
// public/download-axpofit-app/redirect.js posts here just before the redirect.
//
// Alerts go to the ntfy topic below; subscribe to it in the ntfy app.
// Vercel environment variables (all optional):
//   NTFY_TOPIC  overrides the topic.
//   NTFY_URL    optional. Your own ntfy server, default https://ntfy.sh.
//   NTFY_TOKEN  optional. Access token, for a protected topic.

const DEFAULT_TOPIC = "axpofit-dl-6wL7ZklfpdF5UEGssg4jMcPDqVnPp2I28qUeNNdA";

const STORE_NAMES = { ios: "App Store", android: "Google Play" };

// In-app browsers first: their user agents also name the system browser.
const BROWSERS = [
  [/Instagram/, "Instagram"],
  [/FBAN|FBAV|FB_IAB/, "Facebook"],
  [/WhatsApp/i, "WhatsApp"],
  [/Snapchat/, "Snapchat"],
  [/LinkedInApp/, "LinkedIn"],
  [/Twitter|TwitterAndroid/, "X (Twitter)"],
  [/musical_ly|TikTok|BytedanceWebview/, "TikTok"],
  [/Line\//, "LINE"],
  [/Telegram/i, "Telegram"],
  [/GSA\//, "Google app"],
  [/SamsungBrowser/, "Samsung Internet"],
  [/EdgiOS|EdgA/, "Edge"],
  [/FxiOS|Firefox/, "Firefox"],
  [/OPR\/|OPiOS|Opera/, "Opera"],
  [/CriOS/, "Chrome"],
  [/; wv\)/, "In-app browser"],
  [/Chrome\//, "Chrome"],
  [/Safari\//, "Safari"],
];

function clip(value, max = 200) {
  return typeof value === "string" ? value.slice(0, max).replace(/[\r\n]+/g, " ").trim() : "";
}

function header(request, name) {
  const value = request.headers.get(name) || "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function describeDevice(ua, hints) {
  const android = ua.match(/Android ([\d.]+)(?:; ([^;)]+))?/);
  if (android) {
    // Chrome hides the model in its user agent ("K"), so the page sends it from client hints.
    const uaModel = android[2] && android[2].trim() !== "K" ? android[2].replace(/ Build\/.*/, "").trim() : "";
    const model = clip(hints.model, 80) || uaModel || "Android phone";
    return { os: `Android ${clip(hints.platformVersion, 20) || android[1]}`, model };
  }
  const ios = ua.match(/(iPhone|iPad|iPod)[^)]*?OS (\d+(?:_\d+)*)/);
  if (ios) return { os: `iOS ${ios[2].replace(/_/g, ".")}`, model: ios[1] };
  // iPadOS asks for desktop sites with a Mac user agent; the page told us it has touch.
  if (/Macintosh/.test(ua) && hints.touch) return { os: "iPadOS", model: "iPad" };
  if (/Macintosh/.test(ua)) return { os: "macOS", model: "Mac" };
  if (/Windows/.test(ua)) return { os: "Windows", model: "PC" };
  if (/Linux/.test(ua)) return { os: "Linux", model: "PC" };
  return { os: "Unknown OS", model: "Unknown device" };
}

function describeBrowser(ua) {
  const found = BROWSERS.find(([pattern]) => pattern.test(ua));
  return found ? found[1] : "Unknown browser";
}

export function buildAlert(visit, request) {
  const ua = clip(request.headers.get("user-agent") || "", 400);
  const hints = visit.hints && typeof visit.hints === "object" ? visit.hints : {};
  const { os, model } = describeDevice(ua, { ...hints, touch: visit.touch === true });
  const browser = describeBrowser(ua);
  const store = STORE_NAMES[visit.store];

  const place = [header(request, "x-vercel-ip-city"), header(request, "x-vercel-ip-country-region"), header(request, "x-vercel-ip-country")]
    .filter(Boolean)
    .join(", ");
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || request.headers.get("x-real-ip") || "";

  const campaign = visit.campaign && typeof visit.campaign === "object"
    ? Object.entries(visit.campaign).map(([key, value]) => `${clip(key, 30)}=${clip(value, 80)}`).join(", ")
    : "";

  const lines = [
    `Device: ${model} · ${os}`,
    `Browser: ${browser}`,
    `Went to: ${store} (${visit.how === "tap" ? "tapped the store button" : "automatic redirect"})`,
    place && `Location: ${place} (approximate, from IP)`,
    ip && `IP: ${ip}`,
    clip(visit.screen, 20) && `Screen: ${clip(visit.screen, 20)}`,
    clip(visit.language, 40) && `Language: ${clip(visit.language, 40)}`,
    clip(visit.timeZone, 60) && `Time zone: ${clip(visit.timeZone, 60)}`,
    campaign && `Campaign: ${campaign}`,
    clip(visit.referrer, 200) && `Came from: ${clip(visit.referrer, 200)}`,
    `User agent: ${ua}`,
  ].filter(Boolean);

  return {
    title: `AxpoFit download: ${model} → ${store}`,
    message: lines.join("\n"),
    tags: [visit.store === "ios" ? "apple" : "robot", "iphone"],
  };
}

export async function POST(request) {
  const topic = process.env.NTFY_TOPIC || DEFAULT_TOPIC;
  let visit;
  try {
    visit = JSON.parse((await request.text()).slice(0, 4000));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!visit || !STORE_NAMES[visit.store]) return new Response(null, { status: 400 });
  if (!topic) return new Response(null, { status: 204 });

  const alert = buildAlert(visit, request);
  const headers = { "Content-Type": "application/json" };
  if (process.env.NTFY_TOKEN) headers.Authorization = `Bearer ${process.env.NTFY_TOKEN}`;
  try {
    const sent = await fetch((process.env.NTFY_URL || "https://ntfy.sh").replace(/\/$/, ""), {
      method: "POST",
      headers,
      body: JSON.stringify({ topic, ...alert }),
    });
    if (!sent.ok) console.error("ntfy refused the alert", sent.status, await sent.text());
  } catch (error) {
    console.error("ntfy alert failed", error);
  }
  return new Response(null, { status: 204 });
}
