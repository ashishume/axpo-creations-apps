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
  Github,
  Linkedin,
  MapPin,
  MessageCircle,
  Orbit,
} from "lucide-react";
import { journey } from "@/seo/apps";
import { useSeo } from "@/seo/useSeo";
import JourneyClip from "./JourneyClip";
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
    "",
    "Laid off 🥲",
    "Sadly yes I was also impacted ☕ 🎧 📚",
    "j-glass j-break",
  ],
  [
    "June 2026 – Present",
    "DigiCert",
    "Phew! 😮‍💨 I landed at DigiCert. Back to building AI agents, and finally down to one open tab on LinkedIn.",
  ],
];

const apps = [
  [
    "AxpoFit",
    APPS.fitness,
    "/axpo-fitness-icon.png",
    "Workouts built around the equipment you have.",
    "journey-app-fit",
    "Trainers doing deadlifts, pull-ups, presses, rows and curls in a gym",
  ],
  [
    "AxpoMoney",
    APPS.tracker,
    "/axpo-logo.png",
    "Split the trip, then settle up with friends.",
    "journey-app-money",
    "Settling a shared trip in the AxpoMoney Splitter",
  ],
  [
    "Collage Magic",
    APPS.collagemagik,
    "/collagemagik/apple-touch-icon.png",
    "Photos and videos in one moving collage.",
    "journey-app-collage",
    "Travel videos and photos being dropped into one collage",
  ],
] as const;

const signals = [
  [
    "red",
    "Stopped?",
    "WhatsApp me",
    "+91 8557098095",
    "https://wa.me/918557098095",
    "whatsapp",
    MessageCircle,
  ],
  [
    "amber",
    "Slowing down?",
    "LinkedIn",
    "Let’s talk work",
    "https://www.linkedin.com/in/ashishume/",
    "linkedin",
    Linkedin,
  ],
  [
    "green",
    "Home already?",
    "GitHub",
    "See what I’m building",
    "https://github.com/ashishume",
    "github",
    Github,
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
        <div className="j-reel">
          <JourneyClip
            name="journey-loop"
            av1="av01.0.05M.08"
            threshold={0.2}
            label="Travel clips from Himachal, Sikkim, North Bengal and Goa"
          />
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
            Hi, I’m <em>Ashish.</em>
          </h1>
          <p>While traffic stands still, take a little detour with me.</p>
          <a
            className="j-button j-glass"
            href="#apps"
            onClick={() => trackJourney("journey_start")}
          >
            Start the detour <ArrowDown size={18} />
          </a>
        </div>
        <div className="j-location">
          <MapPin size={15} /> Bengaluru, India
        </div>
      </section>
      <section id="apps">
        <h2>
          Following my <em>passion</em>
        </h2>
        <div className="j-apps">
          {apps.map(([name, app, icon, story, clip, label]) => (
            <article key={name}>
              <JourneyClip name={clip} label={label} />
              <h3>
                <img loading="lazy" width="30" height="30" alt="" src={icon} />
                {name}
              </h3>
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
      <footer id="connect">
        <div>
          <h2>
            Still in <em>traffic?</em>
          </h2>
          <p>Say hi, and tell me which signal brought us together.</p>
        </div>
        <div className="j-signal">
          {signals.map(([light, when, title, detail, href, method, Icon]) => (
            <a
              key={light}
              className={"j-" + light}
              href={href}
              onClick={() => trackJourney("contact_click", { method })}
            >
              <i aria-hidden="true">
                <Icon size={34} strokeWidth={1.7} />
              </i>
              <span>
                <small>{when}</small>
                <strong>
                  {title} <ArrowUpRight size={20} aria-hidden="true" />
                </strong>
                <small>{detail}</small>
              </span>
            </a>
          ))}
        </div>
        <a href="#start">
          Back to the start <ArrowUp size={16} />
        </a>
      </footer>
    </main>
  );
}
