import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  LayoutGrid,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Star,
} from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import facade from "@/assets/homepage-story/facade.webp.asset.json";
import partition from "@/assets/homepage-story/partition.webp.asset.json";
import balustrade from "@/assets/homepage-story/balustrade.webp.asset.json";
import shower from "@/assets/homepage-story/shower.jpg.asset.json";
import mirror from "@/assets/homepage-story/mirror.jpg.asset.json";
import curved from "@/assets/homepage-story/curved.webp.asset.json";
import fitout from "@/assets/homepage-story/fitout.webp.asset.json";
import aluminium from "@/assets/homepage-story/aluminium.jpg.asset.json";
import workshop from "@/assets/homepage-story/workshop.jpg.asset.json";
import "./HomepageStory.css";

const services = [
  {
    image: partition,
    title: "Glass partitions",
    description: "Seamless office and residential partitions in crystal-clear tempered glass.",
    to: "/services/frameless-glass-partitions-dubai",
  },
  {
    image: balustrade,
    title: "Railings & balustrades",
    description: "Frameless staircase and balcony balustrades engineered for safety and clarity.",
    to: "/glass-railing-dubai",
  },
  {
    image: shower,
    title: "Shower enclosures",
    description: "Frameless luxury enclosures crafted to your bathroom dimensions.",
    to: "/services/shower-enclosures-dubai",
  },
  {
    image: mirror,
    title: "Mirrors",
    description: "Backlit mirrors and decorative mirror walls cut to the millimetre.",
    to: "/services/custom-mirrors-dubai",
  },
  {
    image: curved,
    title: "Curved & acoustic glass",
    description: "Curved, acoustic and soundproof glass for calm, sculptural spaces.",
    to: "/blog/acoustic-glass-dubai",
  },
  {
    image: facade,
    title: "Façades & curtain walls",
    description: "Glass façades and curtain wall systems for commercial developments.",
    to: "/services/glass-facades-dubai",
  },
  {
    image: fitout,
    title: "Fit-out & branded glass",
    description: "Fit-out partitions, branded glass and architectural graphics.",
    to: "/glass-solutions-interior-fit-out-dubai",
  },
  {
    image: aluminium,
    title: "Aluminium systems",
    description: "Windows, doors, façades and bespoke aluminium fabrication.",
    to: "/aluminium-works-dubai",
  },
] as const;

const projects = [
  {
    image: aluminium,
    title: "Frameless Staircase Balustrade",
    category: "Railings · Palm Jumeirah · 2025",
    to: "/projects/luxury-frameless-villa-glass-dubai",
  },
  {
    image: partition,
    title: "Branded Office Partition",
    category: "Partitions · Jumeirah HQ · 2025",
    to: "/projects/office-glass-partition-installation-dubai",
  },
  {
    image: shower,
    title: "Frameless Shower Enclosure",
    category: "Showers · Emirates Hills · 2025",
    to: "/projects/premium-waterfront-glass-palm-jumeirah",
  },
  {
    image: mirror,
    title: "Backlit LED Mirror Feature",
    category: "Mirrors · Downtown Dubai · 2025",
    to: "/projects/luxury-frameless-villa-glass-dubai",
  },
  {
    image: balustrade,
    title: "Skyline Glass Balustrade",
    category: "Railings · Business Bay · 2025",
    to: "/projects/premium-waterfront-glass-palm-jumeirah",
  },
  {
    image: facade,
    title: "Curtain Wall Aluminium System",
    category: "Commercial · DIFC · 2025",
    to: "/projects/office-glass-partition-installation-dubai",
  },
] as const;

const steps = [
  {
    number: "1",
    title: "Consultation & site survey",
    description: "We visit, measure and listen — translating your space into a precise brief. Completely free.",
  },
  {
    number: "2",
    title: "Design & bespoke quote",
    description: "Shop drawings, glass specs and hardware finishes — signed off by you, quoted within 24 hours.",
  },
  {
    number: "3",
    title: "Fabrication & installation",
    description: "Tempered, laminated and edge-polished to architectural tolerances. Clean, on-schedule install, aftercare included.",
  },
];

const stats = [
  ["2019", "Serving Dubai & the UAE since"],
  ["7", "Emirates we deliver and install across"],
  ["8", "Glass & aluminium disciplines, one team"],
  ["24h", "To a free consultation & bespoke quote"],
];

const reviews = [
  {
    name: "Ahmed Al Mansoori",
    role: "Villa Owner · Emirates Hills",
    text: "Glasser transformed our entire ground floor with frameless glass partitions. Flawless finish, punctual delivery.",
  },
  {
    name: "Sarah Khan",
    role: "Interior Designer · Downtown",
    text: "My go-to partner for premium residential projects in Dubai. Their attention to detail on mirror and shower installations is unmatched.",
  },
  {
    name: "Rajesh Patel",
    role: "Facility Manager · DIFC Tower",
    text: "Office partition renovations across two floors. Clean installation, zero disruption, excellent value.",
  },
  {
    name: "Layla Hassan",
    role: "Architect · Abu Dhabi",
    text: "An exceptional partner for facade glazing — engineering-led, design-respectful, and consistent on quality.",
  },
  {
    name: "Mark Reynolds",
    role: "GM · Boutique Hotel JBR",
    text: "From initial sample boards to final installation, the Glasser team brought a calm, premium standard to our refit.",
  },
  {
    name: "Fatima Al Suwaidi",
    role: "Homeowner · Palm Jumeirah",
    text: "The shower enclosure is a piece of art. Perfectly engineered, beautifully installed.",
  },
];

const faqs = [
  {
    question: "Which areas in the UAE does Glasser serve?",
    answer: "We deliver and install across all seven Emirates — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain — with most projects concentrated in Dubai and Abu Dhabi.",
  },
  {
    question: "Do you offer free site measurement and quotation?",
    answer: "Yes. We offer a completely free site visit, measurement and detailed quotation for all glass and aluminium projects across the UAE.",
  },
  {
    question: "What kind of glass do you use?",
    answer: "We use European-grade tempered and laminated safety glass, toughened to international standards and engineered for UAE climate conditions.",
  },
  {
    question: "Is your work warranted?",
    answer: "Yes. All installations are covered by warranty. We also offer post-installation repair, replacement and maintenance services.",
  },
];

function Eyebrow({ children }: { children: string }) {
  return <p className="story-eyebrow">{children}</p>;
}

export function HomepageStory() {
  const track = useRef<HTMLDivElement | null>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      setCanGoBack(element.scrollLeft > 4);
      setCanGoForward(element.scrollLeft + element.clientWidth < element.scrollWidth - 4);
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function moveServices(direction: number) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.78, behavior: "smooth" });
  }

  return (
    <div className="story-home" data-no-auto-reveal>
      <section id="about" className="story-section">
        <div className="story-wrap story-split">
          <div className="story-photo story-frame">
            <img src={fitout.url} alt="Frameless glass partitions in a modern Dubai office" />
          </div>
          <div className="story-split-copy">
            <h2>Who we are</h2>
            <p>
              Glasser Technical Works LLC delivers premium architectural glass and aluminium solutions for luxury villas,
              corporate offices, hotels, retail spaces, restaurants and commercial developments across Dubai and the UAE — since 2019.
            </p>
            <p>
              Every project is custom-designed, precision-engineered and installed with exceptional craftsmanship, durability
              and modern architectural excellence. Practical answers, measured on site — not theory.
            </p>
            <a className="story-button" href="#expertise">Our expertise</a>
          </div>
        </div>
      </section>

      <section id="process" className="story-section story-process">
        <div className="story-wrap">
          <h2>Working with us takes three steps</h2>
          <p className="story-lead">No long proposals before anyone has spoken to you. Free site visit, measurement and quotation across the UAE.</p>
          <div className="story-steps">
            {steps.map((step) => (
              <article className="story-step" key={step.number}>
                <div className="story-step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="story-section story-expertise">
        <div className="story-wrap">
          <div className="story-section-head">
            <div>
              <h2>Our expertise</h2>
              <p className="story-lead">Bespoke glass &amp; aluminium, end to end — from concept and engineering to delivery and installation.</p>
            </div>
            <div className="story-arrows">
              <button type="button" onClick={() => moveServices(-1)} disabled={!canGoBack} aria-label="Previous services">
                <ArrowLeft />
              </button>
              <button type="button" onClick={() => moveServices(1)} disabled={!canGoForward} aria-label="Next services">
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="story-service-track no-scrollbar" ref={track}>
            {services.map((service) => (
              <Link to={service.to} className="story-service-card" key={service.title} aria-label={`Explore ${service.title}`}>
                <img src={service.image.url} alt={service.title} loading="lazy" />
                <div className="story-service-caption">
                  <LayoutGrid aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="story-drag-note">Drag, scroll or use the arrows — 8 services</p>
        </div>
      </section>

      <section className="story-stats" aria-label="Company facts">
        <div className="story-wrap story-stat-grid">
          {stats.map(([value, label]) => (
            <div className="story-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="story-section story-projects">
        <div className="story-wrap">
          <Eyebrow>Client work · Across the UAE</Eyebrow>
          <h2>Projects shaping the UAE skyline</h2>
          <p className="story-lead">A curated selection of luxury villas, offices and hospitality landmarks where craftsmanship meets architecture.</p>
          <div className="story-project-grid">
            {projects.map((project) => (
              <Link to={project.to} className="story-project-card" key={project.title}>
                <img src={project.image.url} alt={project.title} loading="lazy" />
                <span className="story-project-go" aria-hidden="true"><ArrowUpRight /></span>
                <div className="story-project-caption">
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="story-centred-link">
            <Link to="/projects">View all projects <ArrowUpRight /></Link>
          </div>
        </div>
      </section>

      <section className="story-section story-precision">
        <div className="story-wrap story-split story-split-reverse">
          <div className="story-split-copy">
            <h2>Built on trust, finished with precision</h2>
            <p>We use European-grade tempered and laminated safety glass, toughened to international standards and engineered for UAE climate conditions.</p>
            <p>All installations are covered by warranty, with post-installation repair, replacement and maintenance. You will always know who is doing the work.</p>
            <a className="story-button" href="#contact">Build with us</a>
          </div>
          <div className="story-photo story-frame">
            <img src={workshop.url} alt="Glass fabrication workshop" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="voices" className="story-section story-voices">
        <div className="story-wrap">
          <Eyebrow>Client voices</Eyebrow>
          <h2>Trusted across the Emirates</h2>
          <p className="story-lead">Villa owners, designers, architects and facility teams on working with Glasser.</p>
        </div>
        <div className="story-marquee">
          <div className="story-review-track">
            {[0, 1].map((copy) => (
              <div className="story-review-set" key={copy} aria-hidden={copy === 1}>
                {reviews.map((review) => (
                  <article className="story-review" key={`${copy}-${review.name}`}>
                    <div className="story-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, index) => <Star key={index} aria-hidden="true" />)}
                    </div>
                    <p>“{review.text}”</p>
                    <strong>{review.name}</strong>
                    <span>{review.role}</span>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="story-section story-faq">
        <div className="story-wrap">
          <div className="story-faq-heading">
            <h2>Questions, answered.</h2>
            <p className="story-lead">Everything you need to know before commissioning a glass or aluminium project in the UAE.</p>
          </div>
          <div className="story-faq-list">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              const answerId = `story-faq-answer-${index}`;
              return (
                <div className="story-faq-item" key={faq.question}>
                  <button type="button" aria-expanded={open} aria-controls={answerId} onClick={() => setOpenFaq(open ? null : index)}>
                    <span>{faq.question}</span>
                    <span className="story-faq-icon" aria-hidden="true">{open ? <Minus /> : <Plus />}</span>
                  </button>
                  <div id={answerId} className="story-faq-answer" hidden={!open}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="story-section story-contact">
        <div className="story-wrap">
          <Eyebrow>Start your project</Eyebrow>
          <h2>Let&apos;s build something exceptional.</h2>
          <p className="story-lead">Tell us about your space. We&apos;ll respond with a free consultation and bespoke quote within 24 hours.</p>
          <div className="story-contact-grid">
            <div className="story-contact-details">
              <a href="tel:+971568400838" className="story-contact-card">
                <Phone aria-hidden="true" />
                <span><small>Call / WhatsApp</small>+971 56 840 0838</span>
              </a>
              <a href="mailto:sales@glasseruae.com" className="story-contact-card">
                <Mail aria-hidden="true" />
                <span><small>Email</small>sales@glasseruae.com</span>
              </a>
              <div className="story-contact-card">
                <MapPin aria-hidden="true" />
                <span><small>Address</small>Al Hilal Bldg, Al Nahda St, Al Qusais, Dubai, PO 235485, UAE</span>
              </div>
              <div className="story-contact-card">
                <Clock aria-hidden="true" />
                <span><small>Hours</small>Saturday – Thursday · 8:00 AM – 7:00 PM</span>
              </div>
            </div>
            <EnquiryForm formType="main" />
          </div>
        </div>
      </section>
    </div>
  );
}
