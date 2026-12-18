import Image from "next/image";
import "./home.css";
import QuoteFormV2 from "@/components/QuoteFormV2";
import BeforeAfter from "@/components/BeforeAfter";

const PHONE_DISPLAY = "(252) 550-8551";
const PHONE_HREF = "tel:+12525508551";
const EMAIL = "info@belcinc.com";

// Images mapped from the approved mockup (~/workspace/proactivity/gotfences-redesign-mockup/img/)
// to the real equivalents already in public/images/gallery — no stock photos.
const featured = [
  {
    img: "/images/gallery/IMG_4933.jpeg",
    alt: "Black wood rail fence and gate with barn in background",
    title: "Rail Fencing",
    text: "Classic 2, 3, and 4-rail wood and vinyl fence for pasture, paddock, and curb appeal.",
  },
  {
    img: "/images/gallery/field-wire-fence-13.jpeg",
    alt: "Field wire fence line running across an open pasture",
    title: "Livestock Containment",
    text: "Full-property containment systems designed around how your animals actually move — including electric and hot wire where it's the right tool for the job.",
  },
];

const menu = [
  {
    img: "/images/gallery/IMG_1486.jpeg",
    alt: "White vinyl three-rail arena fence with horses",
    title: "Vinyl Fencing",
    text: "Low-maintenance vinyl rail and privacy fence that holds its color and its line for decades.",
  },
  {
    img: "/images/gallery/rail-wire-fence-sunny-11.jpeg",
    alt: "Rail and wire fence in sunlight",
    title: "Hog & Livestock Wire",
    text: "Tight-mesh hog panel and field fence built to contain — not just suggest a boundary.",
  },
  {
    img: "/images/gallery/privacy-fence-12.jpeg",
    alt: "Board-on-board wood privacy fence",
    title: "Privacy Fencing",
    text: "Solid vinyl and wood privacy fence for the homestead — built tight, built straight.",
  },
  {
    img: "/images/gallery/wire-fence-roadside-10.jpeg",
    alt: "Rail and wire fence with road and building in background",
    title: "Repair & Replace",
    text: "Storm damage, sagging gates, rotted posts — we fix what's down before it costs you stock.",
  },
];

const reasons = [
  {
    n: "01",
    title: "We Work This Ground",
    text: "We know the clay, the slope, and the freeze line around here — so your posts go in right the first time.",
  },
  {
    n: "02",
    title: "Straight Quotes, No Surprises",
    text: "You get one number up front, walked through on-site, before any post hits the ground.",
  },
  {
    n: "03",
    title: "Fence That Actually Contains",
    text: "We build for the animal on the other side of it — rail, wire, or electric hot wire — not just for how it looks from the road.",
  },
];

const work = [
  { img: "/images/gallery/ramm.jpg", alt: "RAMM flex fence paddock with horses and run-in shed", cap: "Flex-rail paddock & run-in shed" },
  { img: "/images/gallery/run-in-shed-framing-07.jpeg", alt: "Four-rail wood fence running along a pasture", cap: "Four-rail pasture fence" },
  { img: "/images/gallery/rail-wire-fence-road-02.jpeg", alt: "Wood rail and wire fence built around a mature tree", cap: "Rail & wire, worked around the tree" },
  { img: "/images/gallery/IMG_4967.jpeg", alt: "Lighted arena with white vinyl rail fence at night", cap: "Vinyl rail arena" },
  { img: "/images/gallery/rail-wire-fence-tree-03.jpeg", alt: "Finished two-bay run-in shed exterior with wood plank stalls", cap: "Run-in shed, two-bay" },
  { img: "/images/gallery/run-in-shed-exterior-05.jpeg", alt: "Run-in shed interior with wood plank stall wall", cap: "Inside the run-in shed" },
  { img: "/images/gallery/rail-fence-pasture-01.jpeg", alt: "Dirt lane lined with rail fence on both sides", cap: "Rail fence, both sides of the drive" },
];

const chips = ["Vinyl Rail", "Wood Rail", "Hog Wire", "Field Fence", "Electric / Hot Wire", "Privacy", "Gates", "Run-In Sheds", "Repair"];

export default function Home() {
  return (
    <div className="gf3">
      <header className="gf3-header">
        <div className="gf3-wrap gf3-header-inner">
          <div className="gf3-brand">
            <Image src="/images/logo.png" alt="Got Fences USA logo" width={46} height={46} />
            <span>Got Fences <em>USA</em></span>
          </div>
          <nav className="gf3-nav">
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#work">Our Work</a>
          </nav>
          <div className="gf3-header-cta">
            <a href={PHONE_HREF} className="gf3-phone-link">{PHONE_DISPLAY}</a>
            <a href="#quote" className="gf3-pill gf3-pill-dark">Get Quote</a>
          </div>
        </div>
      </header>

      <section className="gf3-hero">
        <Image src="/images/gallery/field-wire-fence-13.jpeg" alt="Field wire fence line running across an open pasture" fill priority sizes="100vw" className="gf3-hero-img" />
        <div className="gf3-hero-shade" />
        <div className="gf3-hero-inner">
          <Image src="/images/logo.png" alt="Got Fences USA logo" width={118} height={118} className="gf3-hero-logo" />
          <span className="gf3-eyebrow">Got Fences USA · Serving The Region · Free Estimates</span>
          <h1>Fence Built For <span>Livestock.</span><br />Built To Last.</h1>
          <p className="gf3-lead">Vinyl, rail, hog wire and privacy fencing installed by a crew that knows the difference between a fence that looks good and a fence that holds animals.</p>
          <div className="gf3-ctas">
            <a href={PHONE_HREF} className="gf3-pill gf3-pill-gold">Call {PHONE_DISPLAY}</a>
            <a href="#quote" className="gf3-pill gf3-pill-ghost">Free On-Site Estimate</a>
          </div>
        </div>
      </section>

      <div className="gf3-trust">
        <div className="gf3-wrap gf3-trust-inner">
          <span>Family Owned &amp; Operated</span><b>·</b>
          <span>Licensed &amp; Insured</span><b>·</b>
          <span>Livestock-Safe Installs</span><b>·</b>
          <span>Free On-Site Estimates</span>
        </div>
      </div>

      <section className="gf3-section gf3-note">
        <div className="gf3-wrap gf3-center">
          <span className="gf3-eyebrow gf3-eyebrow-dark">A Note From Us</span>
          <p>Got Fences USA brings <i>genuine</i> fencing expertise to every acre we walk — a crew that picks up the phone when you call, and builds for the animal on the other side of the fence.</p>
        </div>
      </section>

      <section className="gf3-section" id="services" style={{ paddingTop: "1rem" }}>
        <div className="gf3-wrap">
          <span className="gf3-eyebrow gf3-eyebrow-dark">What We Offer</span>
          <h2>Thoughtful <i>fencing</i> for every acre</h2>
          <p className="gf3-sub">From the front yard to the back forty — vinyl, rail, hog wire, electric, and everything between. If it needs a fence, we&apos;ve probably built one like it.</p>

          <div className="gf3-featured">
            {featured.map((s) => (
              <article className="gf3-card" key={s.title}>
                <div className="gf3-card-img gf3-card-img-lg"><Image src={s.img} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 560px" /></div>
                <div className="gf3-card-body">
                  <span className="gf3-eyebrow gf3-eyebrow-dark">Featured Service</span>
                  <h3>{s.title}</h3><p>{s.text}</p>
                  <a href="#quote" className="gf3-more">Get a quote →</a>
                </div>
              </article>
            ))}
          </div>

          <div className="gf3-menu">
            {menu.map((s) => (
              <article className="gf3-card" key={s.title}>
                <div className="gf3-card-img"><Image src={s.img} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 280px" /></div>
                <div className="gf3-card-body gf3-card-body-sm">
                  <h3>{s.title}</h3><p>{s.text}</p>
                  <a href="#quote" className="gf3-more">Get a quote →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gf3-section gf3-dark" id="why">
        <div className="gf3-wrap">
          <span className="gf3-eyebrow">Why Us</span>
          <h2>The Got Fences <i>difference</i></h2>
          <div className="gf3-why">
            {reasons.map((r) => (
              <div key={r.n}>
                <div className="gf3-why-n">{r.n}</div>
                <h3>{r.title}</h3><p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gf3-section" id="work">
        <div className="gf3-wrap">
          <span className="gf3-eyebrow gf3-eyebrow-dark">Recent Work</span>
          <h2>Jobs from around <i>the region</i></h2>
          <p className="gf3-sub">Rail fence, wire fence, privacy fence, and a couple of run-in sheds we&apos;ve built lately.</p>
          <div className="gf3-masonry">
            {work.map((w) => (
              <figure className="gf3-work-item" key={w.img}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={w.alt} loading="lazy" />
                <figcaption>{w.cap}</figcaption>
              </figure>
            ))}
          </div>

          <div className="gf3-ba-block">
            <span className="gf3-eyebrow gf3-eyebrow-dark">The Transformation</span>
            <h2>See the <i>difference</i></h2>
            <p className="gf3-sub">Drag the handle. <strong>Demo only</strong> — this uses one photo treated two ways; the live version needs a real before/after pair from the same spot.</p>
            <BeforeAfter />
          </div>

          <div className="gf3-ba-block">
            <span className="gf3-eyebrow gf3-eyebrow-dark">What We Build</span>
            <h2>Every kind of <i>line</i></h2>
            <div className="gf3-chips">
              {chips.map((c) => (<span className="gf3-chip" key={c}>{c}</span>))}
            </div>
          </div>
        </div>
      </section>

      <section className="gf3-section gf3-dark gf3-final">
        <div className="gf3-wrap gf3-center">
          <span className="gf3-eyebrow">Ready When You Are</span>
          <h2>Your fence isn&apos;t just installed. It&apos;s <i>built right.</i></h2>
          <p className="gf3-sub gf3-sub-light">Free upfront quote · no obligation · we&apos;ll walk the property with you and give you one straight number.</p>
          <div className="gf3-ctas">
            <a href={PHONE_HREF} className="gf3-pill gf3-pill-gold">Call {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="gf3-pill gf3-pill-ghost">{EMAIL}</a>
          </div>
        </div>
      </section>

      <QuoteFormV2 />

      <footer className="gf3-footer">
        <div className="gf3-wrap gf3-footer-grid">
          <div>
            <div className="gf3-brand gf3-brand-footer">
              <Image src="/images/logo.png" alt="Got Fences USA logo" width={42} height={42} />
              <span>Got Fences <em>USA</em></span>
            </div>
            <p>Vinyl, rail, hog wire, and livestock containment fencing, built by a crew that&apos;s been around the barn a time or two. Serving the region.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Vinyl Fencing</a></li>
              <li><a href="#services">Rail Fencing</a></li>
              <li><a href="#services">Hog &amp; Livestock Wire</a></li>
              <li><a href="#services">Privacy Fencing</a></li>
            </ul>
          </div>
          <div>
            <h4>Get In Touch</h4>
            <ul>
              <li><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href="#quote">Request a quote</a></li>
            </ul>
          </div>
        </div>
        <div className="gf3-wrap gf3-footer-bottom">© 2026 Got Fences USA. Serving the region. All rights reserved.</div>
      </footer>

      <div className="gf3-callbar">
        <a href={PHONE_HREF} className="gf3-callbar-call">Call Now</a>
        <a href="#quote" className="gf3-callbar-quote">Free Estimate</a>
      </div>
    </div>
  );
}
