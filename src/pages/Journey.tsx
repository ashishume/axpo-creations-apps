import { initJourneyAnalytics, trackJourney } from "@/lib/journeyAnalytics";
import { useEffect, useState } from "react";
import {
  detectMobilePlatform,
  type MobilePlatform,
} from "@/lib/mobilePlatform";
import { APPS } from "@/lib/constants";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Orbit,
} from "lucide-react";
import { journey } from "@/seo/apps";
import { useSeo } from "@/seo/useSeo";
import "./Journey.css";

const stops = [
  [
    "Jan 2019 – Mar 2021",
    "Nineleaps",
    "Thanks for hiring me straight out of college",
  ],
  [
    "Mar 2021 – Oct 2024",
    "Soroco",
    "Work graph and pretty deep techincal stuffs",
  ],
  [
    "Oct 2024 – April 2026",
    "Contentstack",
    "AI Agents and Content related stuff, enterprise again",
  ],
  [
    "Jul 2026 – Present",
    "Laid off 🥲",
    "Sadly yes I was also impacted ☕ 🎧 📚",
    "j-glass j-break",
  ],
  [
    "Jul 2026 – Present",
    "DigiCert",
    "Phew! 😮‍💨 I landed at DigiCert. Back to building AI agents, and finally down to one open tab on LinkedIn.",
  ],
];

const apps = [
  [
    "AxpoFit",
    APPS.fitness,
    "/axpo-fitness-icon.png",
    "Plan a workout around the equipment you have, then log lunch with a photo.",
  ],
  [
    "AxpoMoney",
    APPS.tracker,
    "/axpo-logo.png",
    "Split a dinner bill, keep track of who paid and settle up with friends.",
  ],
  [
    "Collage Magic",
    APPS.collagemagik,
    "/collagemagik/apple-touch-icon.png",
    "Bring photos and video clips from a trip together in one moving collage.",
  ],
] as const;

export default function Journey() {
  useSeo(journey);
  useEffect(initJourneyAnalytics, []);
  const [platform, setPlatform] = useState<MobilePlatform>("other");
  useEffect(() => {
    setPlatform(detectMobilePlatform(navigator));
  }, []);
  return (
    <main className="journey">
      <section className="j-hero" id="start">
        <img
          className="j-scene"
          src="/journey.webp"
          alt=""
          fetchPriority="high"
        />
        <div className="j-sky" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 99) + "%",
                top: ((i * 23) % 57) + "%",
                animationDelay: -i * 0.37 + "s",
              }}
            />
          ))}
        </div>
        <header>
          <a href="/" className="j-logo">
            <Orbit size={28} strokeWidth={1.4} />
            Axpo Labs
          </a>
          <nav className="j-glass" aria-label="Journey">
            <a href="#apps">Apps</a>
            <a href="#career">Career</a>
            <a href="#connect">
              Connect <ArrowUpRight size={15} />
            </a>
          </nav>
        </header>
        <div className="j-intro">
          <h1>
            Hello <em>there.</em>
          </h1>
          <p className="j-question">
            You scanned this from your car, didn’t you?
          </p>
          <p>
            I’m Ashish Debnath. While traffic stands still, let me take you on a
            little detour. Who knows? I might be able to help you someday.
          </p>
          <a
            className="j-button j-glass"
            href="#apps"
            onClick={() => trackJourney("journey_start")}
          >
            Scroll through my journey <ArrowDown size={18} />
          </a>
        </div>
        <div className="j-location">
          <MapPin size={15} /> Bengaluru, India
        </div>
      </section>
      <section id="apps" className="j-section">
        <div className="j-label">
          <span />
          01 / Axpo Labs
        </div>
        <h2>
          Following my <em>passion</em>
        </h2>
        <div className="j-grid">
          {apps.map(([name, app, icon, story]) => (
            <article key={name} className="j-glass">
              <img loading="lazy" width="68" height="68" alt="" src={icon} />
              <h3>{name}</h3>
              <p>{story}</p>
              <div className="j-stores">
                {platform !== "android" && app.iosUrl && (
                  <a
                    href={app.iosUrl}
                    onClick={() =>
                      trackJourney("app_store_click", {
                        app_name: name,
                        store: "ios",
                      })
                    }
                    aria-label={`${name} on the App Store`}
                  >
                    App Store <ArrowUpRight size={16} />
                  </a>
                )}
                {platform !== "ios" && "androidUrl" in app && (
                  <a
                    href={app.androidUrl}
                    onClick={() =>
                      trackJourney("app_store_click", {
                        app_name: name,
                        store: "android",
                      })
                    }
                    aria-label={`${name} on Google Play`}
                  >
                    Google Play <ArrowUpRight size={16} />
                  </a>
                )}
                {platform === "android" && !("androidUrl" in app) && (
                  <span>Available on iOS only</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="career" className="j-section">
        <div className="j-heading">
          <div className="j-label">
            <span />
            02 / Career
          </div>
          <h2>
            The road <em>so far</em>
          </h2>
        </div>
        <ol>
          {stops.map(([date, place, story, highlight]) => (
            <li key={place}>
              <div className={highlight}>
                <div className="j-label">{date}</div>
                <h3>{place}</h3>
                <p>{story}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <footer id="connect" className="j-section">
        <h2>
          Still in <em>traffic?</em>
        </h2>
        <p>
          If you scanned my QR code because you were bored in traffic, say hi on
          WhatsApp when you’re safely parked. I’d love to know which signal
          brought us together.
        </p>
        <a
          className="j-glass j-chat"
          onClick={() => trackJourney("contact_click", { method: "whatsapp" })}
          href="https://wa.me/918557098095"
        >
          <MessageCircle size={23} />
          <span>
            WhatsApp me<small>+91 8557098095</small>
          </span>
          <ArrowUpRight size={18} />
        </a>
        <div>
          <a
            className="j-button j-glass"
            onClick={() =>
              trackJourney("contact_click", { method: "linkedin" })
            }
            href="https://www.linkedin.com/in/ashishume/"
          >
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <a
            className="j-button j-glass"
            onClick={() => trackJourney("contact_click", { method: "github" })}
            href="https://github.com/ashishume"
          >
            GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <a href="#start">
          Back to the start <ArrowUp size={16} />
        </a>
      </footer>
    </main>
  );
}
