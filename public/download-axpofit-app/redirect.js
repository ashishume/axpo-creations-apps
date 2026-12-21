// AxpoFit store link: https://www.axpocreation.com/download-axpofit-app
// Sends phones to their store and records a Google Ads conversion per store first.
// ?store=ios or ?store=android picks the store regardless of the device.
(function (window, document) {
  // From Google Ads: Goals > Conversions > (the action) > Tag setup. These values are public.
  // `send_to: "AW-123456789/AbCdEf"` means tagId "AW-123456789" and label "AbCdEf".
  // While they are empty, nothing is loaded from Google and the link redirects at once.
  var GOOGLE_ADS = {
    tagId: "",
    labels: { ios: "", android: "" },
  };

  // ID-only App Store URL: keeps working if the app is renamed, and opens the visitor's own country store.
  var STORES = {
    ios: "https://apps.apple.com/app/id6822320198",
    android: "https://play.google.com/store/apps/details?id=com.axpo.fitness",
  };
  var CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  var MAX_WAIT_MS = 2000; // Never hold the visitor longer than this if Google is slow or blocked.
  var IOS_FALLBACK_MS = 2500; // Then try the App Store web link if the app link did nothing.
  var STUCK_MS = 3000; // Then ask the visitor to tap: a tap opens the store where a redirect may not.
  var ALERT_URL = "/api/axpofit-visit"; // Sends Ashish an ntfy alert (api/axpofit-visit.js).
  var HINTS_WAIT_MS = 300; // Most to wait for Android's device model before leaving.

  var query = new URLSearchParams(window.location.search);

  function deviceStore() {
    var nav = window.navigator;
    var ua = nav.userAgent || "";
    if (/android/i.test(ua)) return "android";
    // iPadOS identifies itself as a Mac, so check for touch.
    if (/iPad|iPhone|iPod/i.test(ua) || (nav.platform === "MacIntel" && nav.maxTouchPoints > 1)) return "ios";
    return null;
  }

  function detectStore() {
    var forced = query.get("store");
    return forced === "ios" || forced === "android" ? forced : deviceStore();
  }

  function storeUrl(store) {
    if (store !== "android") return STORES[store];
    // Google Play hands `referrer` to the installed app, so installs keep their campaign.
    var referrer = new URLSearchParams();
    CAMPAIGN_KEYS.forEach(function (key) {
      if (query.get(key)) referrer.set(key, query.get(key));
    });
    var value = referrer.toString();
    return value ? STORES.android + "&referrer=" + encodeURIComponent(value) : STORES.android;
  }

  // Opens the store app itself. A plain web link can leave people on the store's website,
  // above all inside Instagram, Facebook and other in-app browsers. `go` navigates the page.
  function openStore(store, go) {
    var web = storeUrl(store);
    var ua = window.navigator.userAgent || "";
    var onThatDevice = deviceStore() === store;

    if (onThatDevice && store === "android") {
      // Chrome follows the fallback by itself if it cannot start Google Play.
      go(
        "intent://" + web.split("/store/apps/")[1] +
          "#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=" +
          encodeURIComponent(web) + ";end",
      );
    } else if (onThatDevice && (!/Safari\//.test(ua) || /FBAN|FBAV|Instagram/.test(ua))) {
      // In-app browsers on iOS. Safari itself opens the App Store from the web link.
      go("itms-apps://" + web.slice("https://".length));
      window.setTimeout(function () {
        if (!document.hidden) go(web);
      }, IOS_FALLBACK_MS);
    } else {
      go(web);
    }

    window.setTimeout(function () {
      document.documentElement.className = "stuck";
    }, STUCK_MS);
  }

  function trackThen(store, leave) {
    var label = GOOGLE_ADS.tagId && GOOGLE_ADS.labels[store];
    if (!label) return leave();
    var left = false;
    function once() {
      if (left) return;
      left = true;
      leave();
    }
    window.gtag("event", "conversion", {
      send_to: GOOGLE_ADS.tagId + "/" + label,
      event_callback: once,
      transport_type: "beacon",
    });
    window.setTimeout(once, MAX_WAIT_MS);
  }

  // Tells the server which store this visitor is going to, for the ntfy alert, then calls `then`.
  // Never blocks the redirect: failures are ignored and the wait for device hints is capped.
  function notify(store, how, then) {
    var nav = window.navigator;
    var done = false;
    function send(hints) {
      if (done) return;
      done = true;
      try {
        var campaign = {};
        CAMPAIGN_KEYS.forEach(function (key) {
          if (query.get(key)) campaign[key] = query.get(key);
        });
        var screen = window.screen;
        var body = JSON.stringify({
          store: store,
          how: how,
          hints: hints || {},
          touch: nav.maxTouchPoints > 1,
          screen: screen ? screen.width + "x" + screen.height : "",
          language: nav.language || "",
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
          referrer: document.referrer || "",
          campaign: campaign,
        });
        if (!(nav.sendBeacon && nav.sendBeacon(ALERT_URL, new Blob([body], { type: "application/json" })))) {
          window.fetch(ALERT_URL, { method: "POST", body: body, keepalive: true, headers: { "Content-Type": "application/json" } });
        }
      } catch (error) {
        // The alert is a nice-to-have; the visitor still goes to the store.
      }
      then();
    }
    var data = nav.userAgentData;
    if (data && data.getHighEntropyValues) {
      window.setTimeout(send, HINTS_WAIT_MS);
      data.getHighEntropyValues(["model", "platformVersion"]).then(send, function () {
        send();
      });
    } else {
      send();
    }
  }

  if (GOOGLE_ADS.tagId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_ADS.tagId); // Also saves the ad click ID (gclid) from the URL.
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_ADS.tagId;
    document.head.appendChild(tag);
  }

  // Store buttons (desktop visitors, or a phone where the automatic redirect did not happen).
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[data-store]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    var store = link.getAttribute("data-store");
    notify(store, "tap", function () {
      trackThen(store, function () {
        openStore(store, function (url) {
          window.location.assign(url);
        });
      });
    });
  });

  var detected = detectStore();
  if (detected) {
    document.documentElement.className = "redirecting";
    notify(detected, "auto", function () {
      trackThen(detected, function () {
        openStore(detected, function (url) {
          window.location.replace(url);
        });
      });
    });
  }
})(window, document);
