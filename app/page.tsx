import Image from "next/image"
import Link from "next/link"
import { siteUpdated } from "@/lib/content"
import { StatusMark } from "@/components/site/status-mark"
import { PhotoGallery } from "@/components/site/photo-gallery"

const moments = [
  { src: "/images/coastal-moment.png", alt: "The sea at Marine Drive in the first light of morning", caption: "Marine Drive, 6:10 am." },
  { src: "/images/workbench.png", alt: "A well-used workbench and a notebook", caption: "Workbench, Sunday." },
  { src: "/images/aviation.png", alt: "An aircraft in a sunlit hangar", caption: "A quiet hour in the hangar." },
  { src: "/images/mountain-ride.png", alt: "A winding road disappearing into the mountains", caption: "Somewhere on the long way round." },
  { src: "/images/cover.jpg", alt: "A cover picture", caption: "Between  the roads around." },

]

export default function HomePage() {
  return (
    <main id="content">
      <section className="home-hero" aria-labelledby="home-title">
        <Image className="home-hero-image" src="/images/cover.jpg" alt="A motorcycle on a quiet road through the Western Ghats at sunrise" fill priority sizes="100vw" />
        <div className="home-hero-shade" />
        <div className="home-hero-content">
          <p className="hero-kicker">Kerala <span aria-hidden="true">/</span> Autumn 2026</p>
          <h1 id="home-title">Somewhere between the hangar and the open road.</h1>
          <a className="hero-scroll" href="#right-now"><span className="scroll-line" aria-hidden="true" /> Scroll to begin</a>
        </div>
        <span className="hero-index" aria-hidden="true">01 — 05</span>
      </section>

      <div className="page-wrap home-wrap">
        <section className="home-now section-space" id="right-now">
          <div className="module-label"><span>01</span> Right now</div>
          <div className="home-now-content">
            <div className="now-intro">
              <h2>What this season<br className="desktop-break" /> looks like.</h2>
              <p className="date-stamp">Updated {siteUpdated}</p>
              <p className="body-large">I'm coming of age. I'm teaching, learning, flying, and riding. While flying pays the bills, riding gives me peace and pleasure. In the time left over, I'm usually with friends, trying to bring to life one more of my many concocted stories.</p>
            </div>
            <dl className="now-list">
              <div><dt>Building</dt><dd>Still figuring out the road ahead</dd></div>
              <div><dt>Learning</dt><dd>The right way of life</dd></div>
              <div><dt>Riding</dt><dd>Short loops while longer routes take shape</dd></div>
              <div><dt>Reading</dt><dd><em>The Way of the Superior Man</em>, David Deida</dd></div>
            </dl>
          </div>
        </section>

        <section className="looking-ahead section-space" aria-labelledby="looking-title">
          <div className="module-label"><span>02</span> Looking ahead</div>
          <div className="ahead-heading">
            <div><h2 id="looking-title">Where this is heading.</h2><p>A life with more roads, more sky, and more time to write it all down.</p></div>
            <Link className="text-link" href="/bucket">See the full Bucket List <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="ahead-list">
            <Link className="ahead-item" href="/bucket#journeys"><span className="ahead-number">01</span><span className="ahead-copy"><strong>Growing Up</strong><small>a little each time.</small></span><StatusMark status="In Progress" compact /></Link>
            <Link className="ahead-item" href="/bucket#skills"><span className="ahead-number">02</span><span className="ahead-copy"><strong>Make new experiences, new people</strong><small>maybe find the one who's gonna stay together along the way.</small></span><StatusMark status="In Progress" compact /></Link>
            <Link className="ahead-item" href="/bucket#long-term"><span className="ahead-number">03</span><span className="ahead-copy"><strong>Learn more about the nature on the roads.</strong><small>one partner here as well, who can guide and fund the journey.</small></span><StatusMark status="In Progress" compact /></Link>
          </div>
          <div className="ahead-heading">
            <div><p>which phase will you fit-in?</p></div>
          </div>
        </section>

        <section className="moments-section section-space" aria-labelledby="moments-title">
          <div className="module-label"><span>03</span> Current moments</div>
          <div className="section-heading-row"><h2 id="moments-title">A few things lately.</h2><p>Small scenes from the everyday.</p></div>
          <PhotoGallery photos={moments} className="moments-grid" itemClassName="moment" frameClassName="moment-image" />
        </section>

        <section className="home-doors section-space" aria-label="Recent note and current fixation">
          <article className="recent-note-door">
            <div className="module-label"><span>04</span> Notes to Self</div>
            <h2><Link href="/notes">A few things worth keeping.</Link></h2>
            <p className="door-copy">A private archive of things I want to remember, argue with, or simply put down in words.</p>
            <Link className="text-link" href="/notes">Open the archive <span aria-hidden="true">↗</span></Link>
          </article>
          <Link className="fixation-door" href="/things#the-upcoming-ride">
            <div className="module-label"><span>05</span> Current fixation</div>
            <div className="fixation-content"><div className="fixation-image"><Image src="/images/bike-poster.jpg" alt="A close view of a vintage aircraft in a hangar" fill sizes="160px" /></div><div><h2>A solo ride.</h2><p>Cochin to Goa along the coast, taking the long way around and stopping wherever the road feels worth it. <br/> Western Ghats, hairpins, forests, and sleepy coffee towns all the way back to the sea.</p><span className="text-link">In Things I Love <span aria-hidden="true">↗</span></span></div></div>
          </Link>
        </section>
      </div>
    </main>
  )
}
