import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../public/download-axpofit-app/redirect.js", import.meta.url), "utf8");

// The same script with placeholder Google Ads values filled in.
const tracked = source
  .replace('tagId: ""', 'tagId: "AW-1"')
  .replace('labels: { ios: "", android: "" }', 'labels: { ios: "IOS", android: "PLAY" }');

const IOS_URL = "https://apps.apple.com/app/id6822320198";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.axpo.fitness";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)";
const ANDROID = "Mozilla/5.0 (Linux; Android 15; Pixel 9)";
const SAFARI = `${IPHONE} AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1`;
const INSTAGRAM = `${IPHONE} AppleWebKit/605.1.15 Mobile/15E148 Instagram 350.0`;
const IOS_APP_URL = "itms-apps://apps.apple.com/app/id6822320198";
const playApp = (web) =>
  `intent://${web.split("/store/apps/")[1]}#Intent;scheme=market;package=com.android.vending;` +
  `S.browser_fallback_url=${encodeURIComponent(web)};end`;
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";

function visit(script, { userAgent, search = "", platform = "", maxTouchPoints = 0, navigator = {} }) {
  const page = { replaced: [], assigned: [], timers: [], tags: [], beacons: [] };
  let onClick;
  const window = {
    navigator: {
      userAgent,
      platform,
      maxTouchPoints,
      sendBeacon: (url, blob) => page.beacons.push({ url, blob }) > 0,
      ...navigator,
    },
    screen: { width: 393, height: 852 },
    location: {
      search,
      replace: (url) => page.replaced.push(url),
      assign: (url) => page.assigned.push(url),
    },
    setTimeout: (fn) => page.timers.push(fn),
  };
  const document = {
    documentElement: { className: "" },
    head: { appendChild: (tag) => page.tags.push(tag) },
    createElement: () => ({}),
    addEventListener: (_type, handler) => (onClick = handler),
  };
  runInNewContext(script, { window, document, URLSearchParams, Blob, Intl });
  page.document = document;

  page.events = () => [...(window.dataLayer ?? [])].map((args) => [...args]).filter(([name]) => name === "event");
  page.click = (store, extra = {}) => {
    let prevented = false;
    const link = { getAttribute: () => store };
    onClick({ button: 0, target: { closest: () => link }, preventDefault: () => (prevented = true), ...extra });
    return prevented;
  };
  return page;
}

test("phones go to their own store", () => {
  assert.deepEqual(visit(source, { userAgent: SAFARI }).replaced, [IOS_URL]);
  assert.deepEqual(visit(source, { userAgent: ANDROID }).replaced, [playApp(PLAY_URL)]);
  assert.deepEqual(visit(source, { userAgent: MAC, platform: "MacIntel", maxTouchPoints: 5 }).replaced, [IOS_APP_URL]);
});

test("desktop stays on the page", () => {
  assert.deepEqual(visit(source, { userAgent: MAC, platform: "MacIntel" }).replaced, []);
});

test("?store= overrides the device", () => {
  assert.deepEqual(visit(source, { userAgent: MAC, search: "?store=android" }).replaced, [PLAY_URL]);
  assert.deepEqual(visit(source, { userAgent: ANDROID, search: "?store=ios" }).replaced, [IOS_URL]);
});

test("Android keeps the campaign in the Play referrer", () => {
  const [url] = visit(source, { userAgent: ANDROID, search: "?utm_source=google&gclid=abc&other=1" }).replaced;
  const web = decodeURIComponent(url.match(/S\.browser_fallback_url=([^;]+)/)[1]);
  assert.equal(new URL(web).searchParams.get("referrer"), "utm_source=google&gclid=abc");
  assert.equal(url, playApp(web));
});

test("without Google Ads values nothing is loaded from Google", () => {
  assert.deepEqual(visit(source, { userAgent: SAFARI }).tags, []);
});

test("records the store's conversion before leaving, once", () => {
  for (const [userAgent, label, url] of [[SAFARI, "IOS", IOS_URL], [ANDROID, "PLAY", playApp(PLAY_URL)]]) {
    const page = visit(tracked, { userAgent });
    assert.equal(page.tags[0].src, "https://www.googletagmanager.com/gtag/js?id=AW-1");
    assert.deepEqual(page.replaced, [], "waits for the conversion");
    const [[, name, params]] = page.events();
    assert.equal(name, "conversion");
    assert.equal(params.send_to, `AW-1/${label}`);
    params.event_callback();
    page.timers.forEach((fire) => fire());
    assert.deepEqual(page.replaced, [url]);
  }
});

test("still redirects when Google is blocked", () => {
  const page = visit(tracked, { userAgent: SAFARI });
  page.timers.forEach((fire) => fire());
  assert.deepEqual(page.replaced, [IOS_URL]);
});

test("desktop button clicks are tracked", () => {
  const page = visit(tracked, { userAgent: MAC });
  assert.equal(page.click("android"), true);
  assert.equal(page.events()[0][2].send_to, "AW-1/PLAY");
  page.timers.forEach((fire) => fire());
  assert.deepEqual(page.assigned, [PLAY_URL]);
});

test("modified clicks keep the browser's own behaviour", () => {
  assert.equal(visit(tracked, { userAgent: MAC }).click("ios", { metaKey: true }), false);
});

test("in-app browsers on iOS open the App Store app, then fall back to the web link", () => {
  const page = visit(source, { userAgent: INSTAGRAM });
  assert.deepEqual(page.replaced, [IOS_APP_URL]);
  page.timers.forEach((fire) => fire());
  assert.deepEqual(page.replaced, [IOS_APP_URL, IOS_URL]);
});

test("no fallback once the App Store has taken over the screen", () => {
  const page = visit(source, { userAgent: INSTAGRAM });
  page.document.hidden = true;
  page.timers.forEach((fire) => fire());
  assert.deepEqual(page.replaced, [IOS_APP_URL]);
});

test("asks for a tap if the visitor is still on the page", () => {
  const page = visit(source, { userAgent: ANDROID });
  assert.equal(page.document.documentElement.className, "redirecting");
  page.timers.forEach((fire) => fire());
  assert.equal(page.document.documentElement.className, "stuck");
});

const beaconBody = async (page) => JSON.parse(await page.beacons[0].blob.text());

test("tells the alert endpoint which store the visitor went to", async () => {
  const page = visit(source, { userAgent: SAFARI, search: "?utm_source=qr" });
  assert.equal(page.beacons.length, 1);
  assert.equal(page.beacons[0].url, "/api/axpofit-visit");
  const body = await beaconBody(page);
  assert.equal(body.store, "ios");
  assert.equal(body.how, "auto");
  assert.equal(body.screen, "393x852");
  assert.deepEqual(body.campaign, { utm_source: "qr" });
  assert.deepEqual(page.replaced, [IOS_URL]);
});

test("desktop visitors send no alert until they pick a store", async () => {
  const page = visit(source, { userAgent: MAC });
  assert.equal(page.beacons.length, 0);
  page.click("android");
  assert.equal((await beaconBody(page)).how, "tap");
  assert.deepEqual(page.assigned, [PLAY_URL]);
});

test("waits briefly for the Android model, then redirects either way", async () => {
  let resolve;
  const userAgentData = { getHighEntropyValues: () => new Promise((r) => (resolve = r)) };
  const page = visit(source, { userAgent: ANDROID, navigator: { userAgentData } });
  assert.deepEqual(page.replaced, [], "holds for the hints");
  resolve({ model: "Pixel 9", platformVersion: "15.0.0" });
  await new Promise((r) => setImmediate(r));
  assert.deepEqual((await beaconBody(page)).hints, { model: "Pixel 9", platformVersion: "15.0.0" });
  assert.deepEqual(page.replaced, [playApp(PLAY_URL)]);
  page.timers.forEach((fire) => fire());
  assert.equal(page.beacons.length, 1, "the timeout does not send a second alert");

  const slow = visit(source, { userAgent: ANDROID, navigator: { userAgentData: { getHighEntropyValues: () => new Promise(() => {}) } } });
  slow.timers[0]();
  assert.deepEqual(slow.replaced, [playApp(PLAY_URL)]);
});

test("still redirects when the alert cannot be sent", () => {
  const page = visit(source, { userAgent: SAFARI, navigator: { sendBeacon: () => { throw new Error("blocked"); } } });
  assert.deepEqual(page.replaced, [IOS_URL]);
});

test("the alert names the device, store, browser and place", async () => {
  const { buildAlert } = await import("../api/axpofit-visit.js");
  const request = (ua) =>
    new Request("https://www.axpocreation.com/api/axpofit-visit", {
      method: "POST",
      headers: {
        "user-agent": ua,
        "x-vercel-ip-city": "Bengaluru",
        "x-vercel-ip-country-region": "KA",
        "x-vercel-ip-country": "IN",
        "x-forwarded-for": "203.0.113.7, 10.0.0.1",
      },
    });
  const ios = buildAlert({ store: "ios", how: "auto", screen: "393x852", campaign: { utm_source: "qr" } }, request(INSTAGRAM));
  assert.equal(ios.title, "AxpoFit download: iPhone → App Store");
  assert.match(ios.message, /Device: iPhone · iOS 18\.0/);
  assert.match(ios.message, /Browser: Instagram/);
  assert.match(ios.message, /Location: Bengaluru, KA, IN/);
  assert.match(ios.message, /IP: 203\.0\.113\.7/);
  assert.match(ios.message, /Campaign: utm_source=qr/);

  const chrome = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36";
  const android = buildAlert({ store: "android", how: "tap", hints: { model: "SM-S928B", platformVersion: "15.0.0" } }, request(chrome));
  assert.equal(android.title, "AxpoFit download: SM-S928B → Google Play");
  assert.match(android.message, /Android 15\.0\.0/);
  assert.match(android.message, /Browser: Chrome/);
  assert.match(android.message, /tapped the store button/);
});
