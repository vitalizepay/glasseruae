import { memo, useEffect, useRef, useState } from "react";
import { TRUST_LINE } from "@/lib/trust";
import { createPortal } from "react-dom";
import { EnquiryForm } from "./EnquiryForm";
import { Footer } from "./Footer";
import facade from "@/assets/homepage-story/facade.webp.asset.json";
import partition from "@/assets/homepage-story/partition.webp.asset.json";
import balustrade from "@/assets/homepage-story/balustrade.webp.asset.json";
import shower from "@/assets/homepage-story/shower.jpg.asset.json";
import mirror from "@/assets/homepage-story/mirror.jpg.asset.json";
import curved from "@/assets/homepage-story/curved.webp.asset.json";
import fitout from "@/assets/homepage-story/fitout.webp.asset.json";
import aluminium from "@/assets/homepage-story/aluminium.jpg.asset.json";
import uaeOpening from "@/assets/homepage-story/uae-skyscraper-opening.webp.asset.json";
import openingSmall from "@/assets/homepage-story/uae-opening-1280.webp.asset.json";
import openingLarge from "@/assets/homepage-story/uae-opening-1920.webp.asset.json";
import uaeWorkshop from "@/assets/homepage-story/uae-workshop.webp.asset.json";
import sunrise from "@/assets/homepage-story/uae-sunrise-locked.mp4.asset.json";
import sunset from "@/assets/homepage-story/uae-sunset-locked.mp4.asset.json";
import "./HomepageStory.css";

const journey = [
  { image: uaeOpening, title: "Façades & curtain walls", place: "Commercial towers", description: "Glass façades and curtain-wall systems engineered for commercial developments — and for the UAE sun.", alt: "Dubai glass skyscrapers with reflective curtain-wall installation detailing — architectural illustration", position: "center", link: "/services", action: "Explore façades" },
  { image: partition, title: "Glass partitions", place: "Offices & boardrooms", description: "Seamless office and residential partitions in crystal-clear tempered glass, measured and fitted to the millimetre.", alt: "Frameless glass partition around an office boardroom", position: "center", link: "/services", action: "Explore partitions" },
  { image: balustrade, title: "Railings & balustrades", place: "Villa staircases", description: "Frameless staircase and balcony balustrades engineered for safety, clarity and an uninterrupted view.", alt: "Frameless glass balustrade along a villa staircase", position: "center", link: "/services", action: "Explore balustrades" },
  { image: shower, title: "Shower enclosures", place: "Bathrooms", description: "Frameless luxury enclosures crafted to your bathroom dimensions, with hardware finished to match.", alt: "Frameless glass shower enclosure in a marble bathroom", position: "center", link: "/services", action: "Explore showers" },
  { image: mirror, title: "Mirrors", place: "Vanities", description: "Backlit mirrors and decorative mirror walls cut to the millimetre — the finishing light of a room.", alt: "Backlit mirror above a stone vanity basin", position: "center", link: "/services", action: "Explore mirrors" },
  { image: curved, title: "Curved & acoustic glass", place: "Meeting rooms", description: "Curved, acoustic and soundproof glass for calm, sculptural spaces that still feel open.", alt: "Curved glass meeting room in a bright office", position: "center", link: "/services", action: "Explore curved glass" },
  { image: fitout, title: "Fit-out & branded glass", place: "Office fit-outs", description: "Fit-out partitions, branded glass and architectural graphics for retail and hospitality.", alt: "Glass fit-out partitions across an open-plan office floor", position: "center", link: "/services", action: "Explore fit-out" },
  { image: aluminium, title: "Aluminium systems", place: "Staircases & handrails", description: "Windows, sliding doors, louvres, pergolas and bespoke aluminium fabrication, made to measure.", alt: "Glass staircase with aluminium handrail in a villa hallway", position: "center", link: "#contact", action: "Start your project" },
] as const;

const projects = [
  { image: aluminium, category: "Railings · Palm Jumeirah · 2025", title: "Frameless Staircase Balustrade" },
  { image: partition, category: "Partitions · Jumeirah HQ · 2025", title: "Branded Office Partition" },
  { image: shower, category: "Showers · Emirates Hills · 2025", title: "Frameless Shower Enclosure" },
  { image: mirror, category: "Mirrors · Downtown Dubai · 2025", title: "Backlit LED Mirror Feature" },
  { image: balustrade, category: "Railings · Business Bay · 2025", title: "Skyline Glass Balustrade" },
  { image: facade, category: "Commercial · DIFC · 2025", title: "Curtain Wall Aluminium System" },
] as const;
const reviews = [
  ["Glasser transformed our entire ground floor with frameless glass partitions. Flawless finish, punctual delivery.", "Ahmed Al Mansoori", "Villa Owner · Emirates Hills"],
  ["My go-to partner for premium residential projects in Dubai. Their attention to detail on mirror and shower installations is unmatched.", "Sarah Khan", "Interior Designer · Downtown"],
  ["Office partition renovations across two floors. Clean installation, zero disruption, excellent value.", "Rajesh Patel", "Facility Manager · DIFC Tower"],
  ["An exceptional partner for facade glazing — engineering-led, design-respectful, and consistent on quality.", "Layla Hassan", "Architect · Abu Dhabi"],
  ["From initial sample boards to final installation, the Glasser team brought a calm, premium standard to our refit.", "Mark Reynolds", "GM · Boutique Hotel JBR"],
  ["The shower enclosure is a piece of art. Perfectly engineered, beautifully installed.", "Fatima Al Suwaidi", "Homeowner · Palm Jumeirah"],
] as const;
const faqs = [
  ["Which areas in the UAE does Glasser serve?", "We deliver and install across all seven Emirates — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain — with most projects concentrated in Dubai and Abu Dhabi."],
  ["Do you offer free site measurement and quotation?", "Yes. We offer a completely free site visit, measurement and detailed quotation for all glass and aluminium projects across the UAE."],
  ["What kind of glass do you use?", "We use European-grade tempered and laminated safety glass, toughened to international standards and engineered for UAE climate conditions."],
  ["Is your work warranted?", "Yes. All installations are covered by warranty. We also offer post-installation repair, replacement and maintenance services."],
] as const;

const reviewMarkup = (hidden = false) => reviews.map(([text, name, role]) => `<article class="quote"${hidden ? ' aria-hidden="true"' : ""}><div class="stars">★★★★★</div><p>“${text}”</p><b>${name}</b><span>${role}</span></article>`).join("");

const markup = `
<header class="pill left">
 <button class="burger" id="burger" aria-label="Open menu"><span></span></button>
 <a class="logo" href="#top" aria-label="Glasser Technical Works LLC"><span class="mark">G</span><span><b>Glasser</b><small>TECHNICAL WORKS LLC</small></span></a>
</header>
<div class="pill right">
 <span class="flag" aria-hidden="true"></span>
 <a class="phone" href="tel:+971568400838">+971 56 840 0838</a>
 <a class="btn" href="#contact">Get Quote</a>
</div>
<button class="close" id="closeMenu" aria-label="Close menu">✕</button>
<nav class="menu" id="menu" aria-label="Main menu"><div class="wrap menu-in">
 <a class="big" href="#journey"><i>01</i>The glass journey</a>
 <a class="big" href="#about"><i>02</i>Who we are</a>
 <a class="big" href="#process"><i>03</i>How we work</a>
 <a class="big" href="/services"><i>04</i>Our services</a>
 <a class="big" href="/glass-solutions-interior-fit-out-dubai"><i>05</i>For Fit-Out Companies</a>
 <a class="big" href="#projects"><i>06</i>Featured work</a>
 <a class="big" href="#voices"><i>07</i>Client voices</a>
 <a class="big" href="#faq"><i>08</i>FAQ</a>
 <a class="big" href="#contact"><i>09</i>Start your project</a>
 <div class="mfoot"><a href="tel:+971568400838">+971 56 840 0838</a><a href="mailto:sales@glasseruae.com">sales@glasseruae.com</a><span>Al Qusais, Dubai, UAE</span></div>
</div></nav>
<main id="top">
<section class="journey" id="journey" aria-label="Glasser UAE — glass and aluminium work, in photographs">
 <div class="jsticky">
  ${journey.map((item, index) => `<figure class="jphoto" data-photo="${index}"><img ${index === 0 ? `src="${openingLarge.url}" srcset="${openingSmall.url} 1280w, ${openingLarge.url} 1920w" sizes="100vw" fetchpriority="high" width="1920" height="1080"` : `data-src="${item.image.url}" loading="lazy" fetchpriority="low"`} alt="${item.alt}" style="object-position:${item.position}" decoding="async">${index === 0 ? [sunrise, sunset].map((clip, clipIndex) => `<video class="opening-video" data-src="${clip.url}" data-clip="${clipIndex}" aria-label="Dubai ${clipIndex === 0 ? "sunrise" : "sunset"} sky motion" muted playsinline preload="none" width="1920" height="1080"></video>`).join("") : ""}</figure>`).join("")}
  <div class="hero hero-overlay" id="heroOverlay"><div class="wrap">
   <p class="eyebrow fadeup" style="animation-delay:.2s">Glasser Technical Works LLC</p>
   <h1 id="heroTitle">${["Glass", "&amp;", "aluminium", "works", "in", "Dubai."].map(word => `<span class="w"><span>${word}</span></span>`).join(" ")}</h1>
   <p class="tag fadeup" style="animation-delay:.85s">Precision fabrication | Flawless installation | Built to last.</p>
   <p class="sub fadeup" style="animation-delay:1s">Glass partitions, façades and bespoke aluminium systems for commercial spaces and private residences across the UAE.</p>
   <div class="cta fadeup" style="animation-delay:1.15s"><a class="btn" href="#contact">Discuss your project ↗</a><a class="btn ghost" href="#projects">Explore our projects ↗</a></div>
   <div class="scrollcue fadeup" style="animation-delay:1.3s"><i></i>Scroll — see the work</div>
  </div></div>
  ${journey.map((item, index) => `<article class="jcap" data-cap="${index}"><div class="jn">${String(index + 1).padStart(2, "0")}</div><h3>${item.title}</h3><p>${item.description}</p><span class="jplace">${item.place}</span><a href="${item.link}">${item.action} ↗</a></article>`).join("")}
  <div class="jnav"><div class="jdots" role="group" aria-label="Journey photographs">
   ${journey.map((item, index) => `<button class="jdot" data-go="${index}" aria-label="Photo ${index + 1}: ${item.title}"><i></i></button>`).join("")}
  </div><div class="jbar" aria-hidden="true"><i id="jbarFill"></i></div><button class="jskip" id="jskip">Skip tour ↓</button></div>
 </div>
</section>
<div class="sheet">
<section id="about"><div class="wrap split">
 <div class="ph clip"><img src="${fitout.url}" alt="Frameless glass partitions in a modern Dubai office" loading="lazy" decoding="async"></div>
 <div><h2 class="rv r">Who we are</h2><p class="rv r d1">Glasser Technical Works LLC delivers premium architectural glass and aluminium solutions for luxury villas, corporate offices, hotels, retail spaces, restaurants and commercial developments across Dubai and the UAE — since 2019.</p><p class="rv r d2">Every project is custom-designed, precision-engineered and installed with exceptional craftsmanship, durability and modern architectural excellence. Practical answers, measured on site — not theory.</p><p class="trust-line rv r d2" data-trust-line>${TRUST_LINE}</p><a class="btn" href="/services">Explore our services</a></div>
</div></section>
<section id="fit-out" class="fitout-strip" aria-labelledby="fit-out-heading"><div class="wrap">
 <p class="eyebrow rv">Trade enquiries · UAE</p><h2 id="fit-out-heading" class="rv d1">For interior designers &amp; fit-out companies</h2>
 <p class="lead rv d2">One glass and aluminium package for your project. Send drawings or a BOQ for an itemised quotation.</p>
 <div class="cta rv d2"><a class="btn" href="/glass-solutions-interior-fit-out-dubai">See fit-out solutions</a><a class="btn ghost" href="https://wa.me/971568400838?text=Hi%20Glasser%2C%20I%20have%20a%20fit-out%20project%20and%20would%20like%20a%20quotation.%20I%20can%20share%20drawings%20or%20a%20BOQ." target="_blank" rel="noopener">WhatsApp</a></div>
</div></section>
<section id="process" style="padding-top:20px;padding-bottom:24px"><div class="wrap">
 <h2 class="rv">Working with us takes three steps</h2><p class="lead rv d1">No long proposals before anyone has spoken to you. Free site visit, measurement and quotation across the UAE.</p>
 <div class="steps"><article class="step rv"><div class="n">1</div><h3>Consultation &amp; site survey</h3><p>We visit, measure and listen — translating your space into a precise brief. Completely free.</p></article><article class="step rv d1"><div class="n">2</div><h3>Design &amp; bespoke quote</h3><p>Shop drawings, glass specs and hardware finishes — signed off by you, quoted within 24 hours.</p></article><article class="step rv d2"><div class="n">3</div><h3>Fabrication &amp; installation</h3><p>Tempered, laminated and edge-polished to architectural tolerances. Clean, on-schedule install, aftercare included.</p></article></div>
</div></section>

<section style="padding:24px 0 48px"><div class="wrap stats" id="stats">
 <div class="stat rv"><b><span class="count" data-to="2019">0</span></b><span>Serving Dubai &amp; the UAE since</span></div><div class="stat rv d1"><b><span class="count" data-to="7">0</span></b><span>Emirates we deliver and install across</span></div><div class="stat rv d2"><b><span class="count" data-to="8">0</span></b><span>Glass &amp; aluminium disciplines, one team</span></div><div class="stat rv d3"><b><span class="count" data-to="24">0</span>h</b><span>To a free consultation &amp; bespoke quote</span></div>
</div></section>
<section style="padding-top:20px"><div class="wrap"><p class="eyebrow rv">Client work · Across the UAE</p><h2 class="rv d1" style="max-width:820px">Projects shaping the UAE skyline</h2><p class="lead rv d2">A curated selection of luxury villas, offices and hospitality landmarks where craftsmanship meets architecture.</p><div class="proj" id="projects">${projects.map((project, index) => `<article class="pcard rv ${index % 3 === 1 ? "d1" : index % 3 === 2 ? "d2" : ""}"><img loading="lazy" src="${project.image.url}" alt="${project.title}" decoding="sync"><span class="go">↗</span><div class="cap"><small>${project.category}</small><h3>${project.title}</h3></div></article>`).join("")}</div></div></section>
<section style="padding-top:20px"><div class="wrap split rev"><div><h2 class="rv l">Built on trust, finished with precision</h2><p class="rv l d1">We use European-grade tempered and laminated safety glass, toughened to international standards and engineered for UAE climate conditions.</p><p class="rv l d2">All installations are covered by warranty, with post-installation repair, replacement and maintenance. You will always know who is doing the work.</p><a class="btn rv l d3" href="#contact">Build with us</a></div><div class="ph clip"><img src="${uaeWorkshop.url}" alt="People-free UAE-style glass and aluminium workshop — architectural illustration" width="2048" height="2048" loading="lazy" decoding="async"></div></div></section>
<section class="voices" id="voices"><div class="wrap"><p class="eyebrow rv">Client voices</p><h2 class="rv d1">Trusted across the Emirates</h2><p class="lead rv d2">Villa owners, designers, architects and facility teams on working with Glasser.</p></div><div class="marquee" id="marquee">${reviewMarkup()}${reviewMarkup(true)}</div></section>
<section id="faq"><div class="wrap"><div style="text-align:center"><h2 class="rv">Questions, answered.</h2><p class="lead rv d1" style="margin-inline:auto">Everything you need to know before commissioning a glass or aluminium project in the UAE.</p></div><div class="faq" id="faqList">${faqs.map(([question, answer]) => `<div class="qa rv"><button aria-expanded="false">${question}<i>+</i></button><div class="a"><p>${answer}</p></div></div>`).join("")}</div></div></section>
<section class="contact" id="contact"><div class="wrap"><p class="eyebrow rv">Start your project</p><h2 class="rv d1">Let's build something exceptional.</h2><p class="lead rv d2">Tell us about your space. We'll respond with a free consultation and bespoke quote within 24 hours.</p><div class="cgrid"><div class="rv l"><div class="cinfo"><a href="tel:+971568400838"><span class="ic" aria-hidden="true">☎</span><span><small>Call / WhatsApp</small>+971 56 840 0838</span></a><a href="mailto:sales@glasseruae.com"><span class="ic" aria-hidden="true">✉</span><span><small>Email</small>sales@glasseruae.com</span></a><div><span class="ic" aria-hidden="true">⌖</span><span><small>Address</small>Al Qusais Industrial Area 3, Dubai, United Arab Emirates</span></div><div><span class="ic" aria-hidden="true">◷</span><span><small>Hours</small>Monday – Saturday · 09:00–20:00 · Sunday closed</span></div></div></div><div id="reference-enquiry" class="reference-enquiry"></div></div></div></section>
</div></main>
<div id="reference-footer"></div>
<a class="wa" href="https://wa.me/971568400838?text=Hello%20Glasser%2C%20I%27d%20like%20a%20free%20quote%20for%20my%20project." target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg></a>
<button class="top" id="toTop" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="bgc" cx="24" cy="24" r="21"/><circle class="fgc" id="ringFg" cx="24" cy="24" r="21"/></svg>↑</button>`;

const StaticHomepage = memo(function StaticHomepage() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
});

export function HomepageStory() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [enquiryMount, setEnquiryMount] = useState<HTMLElement | null>(null);
  const [footerMount, setFooterMount] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    setEnquiryMount(root.querySelector<HTMLElement>("#reference-enquiry"));
    setFooterMount(root.querySelector<HTMLElement>("#reference-footer"));

    const abort = new AbortController();
    const signal = abort.signal;
    const timers = new Set<number>();
    const observers: IntersectionObserver[] = [];
    let active = true;
    let menuCloseTimer = 0;
    const later = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => { timers.delete(timer); if (active) callback(); }, delay);
      timers.add(timer);
      return timer;
    };
    const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
    const $$ = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
    const menu = $("#menu");
    const setMenu = (open: boolean) => {
      if (!menu) return;
      window.clearTimeout(menuCloseTimer);
      if (open) {
        menu.classList.add("show");
        requestAnimationFrame(() => requestAnimationFrame(() => { if (active) menu.classList.add("open"); }));
      } else {
        menu.classList.remove("open");
        menuCloseTimer = later(() => menu.classList.remove("show"), 780);
      }
      root.classList.toggle("menuopen", open);
      document.body.style.overflow = open ? "hidden" : "";
      $$<HTMLAnchorElement>(".menu a.big").forEach((link, index) => { link.style.transitionDelay = open ? `${0.18 + index * 0.07}s` : "0s"; });
    };
    $("#burger")?.addEventListener("click", () => setMenu(true), { signal });
    $("#closeMenu")?.addEventListener("click", () => setMenu(false), { signal });
    $$(".menu a").forEach((link) => link.addEventListener("click", () => setMenu(false), { signal }));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); }, { signal });

    $$(".qa").forEach((item) => {
      const button = item.querySelector("button");
      const answer = item.querySelector<HTMLElement>(".a");
      if (!button || !answer) return;
      button.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        $$(".qa").forEach((other) => {
          other.classList.remove("open");
          const otherAnswer = other.querySelector<HTMLElement>(".a");
          if (otherAnswer) otherAnswer.style.maxHeight = "0";
          other.querySelector("button")?.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          answer.style.maxHeight = `${answer.scrollHeight}px`;
          button.setAttribute("aria-expanded", "true");
        }
      }, { signal });
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("in"); revealObserver.unobserve(entry.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px 120px 0px" });
    observers.push(revealObserver);
    $$(".rv,.ph.clip,.stat").forEach((element) => revealObserver.observe(element));
    const revealVisible = () => {
      $$(".rv:not(.in),.ph.clip:not(.in),.stat:not(.in)").forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < innerHeight * 0.94 && bounds.bottom > 0) element.classList.add("in");
      });
    };
    window.addEventListener("scroll", revealVisible, { passive: true, signal });
    window.addEventListener("resize", revealVisible, { signal });
    later(revealVisible, 300);
    const revealInterval = window.setInterval(revealVisible, 500);
    later(() => {
      $$(".rv:not(.in),.ph.clip:not(.in),.stat:not(.in)").forEach((element) => element.classList.add("in"));
      $$(".count").forEach((element) => { if (!element.dataset.done) { element.dataset.done = "1"; element.textContent = element.dataset.to || "0"; } });
      window.clearInterval(revealInterval);
    }, 2200);

    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        countObserver.unobserve(element);
        const target = Number(element.dataset.to || 0);
        let start: number | null = null;
        element.dataset.done = "1";
        const tick = (time: number) => {
          if (!active) return;
          start ??= time;
          const progress = Math.min((time - start) / 1600, 1);
          element.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    observers.push(countObserver);
    $$(".count").forEach((element) => countObserver.observe(element));

    const toTop = $("#toTop");
    const ring = $("#ringFg") as unknown as SVGCircleElement | null;
    const circumference = 2 * Math.PI * 21;
    if (ring) { ring.style.strokeDasharray = String(circumference); ring.style.strokeDashoffset = String(circumference); }
    let pageFrame = false;
    const updatePage = () => {
      const y = window.scrollY;
      root.classList.toggle("scrolled", y > 40);
      toTop?.classList.toggle("show", y > 650);
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (ring) ring.style.strokeDashoffset = String(circumference * (1 - (distance > 0 ? y / distance : 0)));
      pageFrame = false;
    };
    window.addEventListener("scroll", () => { if (!pageFrame) { pageFrame = true; requestAnimationFrame(updatePage); } }, { passive: true, signal });
    updatePage();
    toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }), { signal });

    const openingVideos = $$<HTMLVideoElement>(".opening-video");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeClip = 0;
    let openingReady = false;
    const openingVisible = () => openingReady && !document.hidden && !motionPreference.matches && window.scrollY < innerHeight * 0.6;
    const syncOpening = () => {
      openingVideos.forEach((video, index) => {
        video.muted = true;
        if (index === activeClip && openingVisible()) {
          if (!video.src) { video.src = video.dataset["src"] || ""; video.load(); }
          if (video.paused) void video.play().catch(() => {});
        } else video.pause();
        if (motionPreference.matches) video.classList.remove("playing");
      });
    };
    openingVideos.forEach((video, index) => {
      video.addEventListener("playing", () => {
        // Fade the incoming clip over the outgoing frame, never through the poster.
        openingVideos.forEach((other) => { other.style.zIndex = other === video ? "2" : "1"; });
        video.classList.add("playing");
        const upcoming = openingVideos[(index + 1) % openingVideos.length];
        if (upcoming && !upcoming.src) { upcoming.src = upcoming.dataset["src"] || ""; upcoming.preload = "auto"; upcoming.load(); }
      }, { signal });
      video.addEventListener("transitionend", (event) => {
        if (event.propertyName !== "opacity" || index !== activeClip) return;
        openingVideos.forEach((other) => {
          if (other !== video) { other.classList.remove("playing"); other.pause(); }
        });
      }, { signal });
      const advanceClip = () => {
        if (index !== activeClip || !openingVisible()) return;
        const next = openingVideos[(index + 1) % openingVideos.length];
        if (!next || next.readyState < 3) return;
        activeClip = (index + 1) % openingVideos.length;
        next.currentTime = 0;
        void next.play().catch(() => { activeClip = index; });
      };
      video.addEventListener("timeupdate", () => {
        if (video.duration - video.currentTime <= 0.9) advanceClip();
      }, { signal });
      video.addEventListener("ended", advanceClip, { signal });
    });
    window.addEventListener("scroll", syncOpening, { passive: true, signal });
    document.addEventListener("visibilitychange", syncOpening, { signal });
    motionPreference.addEventListener("change", syncOpening, { signal });
    // Reserve the first paint for the still; video downloads start only afterwards.
    const openingImage = $<HTMLImageElement>('[data-photo="0"] img');
    if (openingImage) {
      void openingImage.decode().then(() => {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (!active) return;
          openingVideos.forEach(video => { video.poster = openingImage.currentSrc; });
          openingReady = true;
          syncOpening();
        }));
      }).catch(() => {});
    }

    const section = $("#journey");
    if (section) {
      const photos = $$(".jphoto");
      const captions = $$(".jcap");
      const dots = $$(".jdot");
      const overlay = $("#heroOverlay");
      const fill = $("#jbarFill");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const count = photos.length;
      let current = -1;
      let scheduled = false;
      const clamp = (value: number) => Math.min(1, Math.max(0, value));
      const smooth = (value: number) => value * value * (3 - 2 * value);
      const renderJourney = () => {
        scheduled = false;
        const distance = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = clamp(-section.getBoundingClientRect().top / distance);
        const position = progress * count;
        const photoPosition = Math.min(count - 1, Math.max(0, position - 1));
        const first = Math.min(count - 2, Math.floor(photoPosition));
        const blend = smooth(photoPosition - first);
        photos.forEach((photo, index) => {
          const image = photo.querySelector<HTMLImageElement>("img");
          // Stacked photos are all in the viewport: native lazy loading alone loads them all.
          if (image && image.dataset["src"] && (index === first || (position > 0.05 && index === first + 1))) {
            image.src = image.dataset["src"];
            delete image.dataset["src"];
          }
          photo.style.opacity = index === first ? "1" : index === first + 1 ? String(blend) : "0";
          if (index === 0) {
            // Keep the opening architecture locked; only the sky in the clips moves.
            photo.querySelectorAll<HTMLElement>("img,video").forEach((media) => { media.style.transform = "none"; });
          } else if (!reduced && image && (index === first || index === first + 1)) {
            const local = clamp(photoPosition - index + 0.5);
            const scale = 1.15 - 0.11 * local;
            const x = (index % 2 ? 1 : -1) * (local - 0.5) * 34;
            photo.querySelectorAll<HTMLElement>("img,video").forEach((media) => { media.style.transform = `scale(${scale.toFixed(4)}) translate3d(${x.toFixed(1)}px,0,0)`; });
          }
        });
        if (overlay) {
          const opacity = 1 - smooth(clamp((position - 0.06) / 0.44));
          overlay.style.opacity = String(opacity);
          overlay.style.transform = reduced ? "none" : `translate3d(0,${(-44 * (1 - opacity)).toFixed(1)}px,0)`;
          overlay.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
          overlay.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
        }
        const selected = Math.round(position) - 1;
        if (selected !== current) {
          current = selected;
          captions.forEach((caption, index) => caption.classList.toggle("on", index === selected));
          dots.forEach((dot, index) => dot.classList.toggle("on", index === selected));
        }
        if (fill) fill.style.width = `${progress * 100}%`;
      };
      const scheduleJourney = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(renderJourney); } };
      window.addEventListener("scroll", scheduleJourney, { passive: true, signal });
      window.addEventListener("resize", scheduleJourney, { signal });
      dots.forEach((dot, index) => dot.addEventListener("click", () => {
        const distance = section.offsetHeight - window.innerHeight;
        window.scrollTo({ top: section.offsetTop + (distance * (index + 1)) / count, behavior: reduced ? "auto" : "smooth" });
      }, { signal }));
      $("#jskip")?.addEventListener("click", () => {
        const sheet = $(".sheet");
        window.scrollTo({ top: sheet ? sheet.offsetTop : 0, behavior: reduced ? "auto" : "smooth" });
      }, { signal });
      renderJourney();
    }

    return () => {
      active = false;
      openingVideos.forEach((video) => { video.pause(); video.removeAttribute("src"); video.load(); });
      abort.abort();
      window.clearTimeout(menuCloseTimer);
      window.clearInterval(revealInterval);
      timers.forEach((timer) => window.clearTimeout(timer));
      observers.forEach((observer) => observer.disconnect());
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <div ref={rootRef} className="reference-home" data-no-auto-reveal>
        <StaticHomepage />
      </div>
      {enquiryMount && createPortal(<EnquiryForm formType="main" />, enquiryMount)}
      {footerMount && createPortal(<Footer />, footerMount)}
    </>
  );
}
