import React, { useState, useEffect } from "react";
import "./home.css";

const Home: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="page">
      {/* HEADER */}
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="header__inner">
          <a href="#" className="header__logo">
            <span className="header__logo-mark">◈</span>
            <span className="header__logo-text">Nexlify</span>
          </a>

          <nav className={`header__nav${menuOpen ? " header__nav--open" : ""}`}>
            <a
              href="#"
              className="header__nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#features"
              className="header__nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#contact"
              className="header__nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="#"
              className="header__nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Start Free
            </a>
          </nav>

          <button
            className={`header__burger${menuOpen ? " header__burger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div
            className="hero__bg-shape hero__bg-shape--1"
            aria-hidden="true"
          />
          <div
            className="hero__bg-shape hero__bg-shape--2"
            aria-hidden="true"
          />
          <div className="container hero__inner">
            <div className="hero__content">
              <div className="hero__badge">✦ Powered by AI</div>
              <h1 className="hero__headline">
                Work smarter.
                <br />
                <span className="hero__headline-accent">Ship faster.</span>
              </h1>
              <p className="hero__tagline">
                Nexlify unifies your team's workflow, automates the tedious, and
                surfaces insights that move the needle — all in one elegant
                platform.
              </p>
              <div className="hero__actions">
                <a href="#" className="btn btn--primary">
                  Get Started →
                </a>
                <a href="#features" className="btn btn--ghost">
                  See Features
                </a>
              </div>
              <p className="hero__sub">
                No credit card required · Free 14-day trial
              </p>
            </div>

            <div className="hero__visual">
              <div className="hero__image-wrapper">
                <img
                  src="https://placehold.co/620x400/0f0f13/5b5ef4?text=Nexlify+Dashboard&font=raleway"
                  alt="Nexlify dashboard preview"
                  className="hero__image"
                  width={620}
                  height={400}
                />
                <div className="hero__image-glow" aria-hidden="true" />
              </div>
              <div className="hero__stat hero__stat--a">
                <span className="hero__stat-number">98%</span>
                <span className="hero__stat-label">Uptime SLA</span>
              </div>
              <div className="hero__stat hero__stat--b">
                <span className="hero__stat-number">3.2×</span>
                <span className="hero__stat-label">Faster delivery</span>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT DESCRIPTION */}
        <section className="description">
          <div className="container description__inner">
            <p className="description__eyebrow">What is Nexlify?</p>
            <h2 className="description__heading">
              One platform. Zero friction.
            </h2>
            <p className="description__body">
              Nexlify is the all-in-one productivity operating system built for
              modern teams who refuse to compromise. From project planning to
              intelligent automation and real-time analytics, every tool you
              need lives in one place — beautifully designed, deeply integrated,
              and ready to scale with you from day one.
            </p>
            <div className="description__divider" aria-hidden="true" />
          </div>
        </section>

        {/* FEATURES */}
        <section className="features" id="features">
          <div className="container">
            <p className="section-eyebrow">Why teams love us</p>
            <h2 className="section-heading">Built for the way you work</h2>

            <div className="features__grid">
              <article className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  ⚡
                </div>
                <h3 className="feature-card__title">Lightning Automation</h3>
                <p className="feature-card__desc">
                  Design powerful no-code workflows in minutes. Automate
                  repetitive tasks, eliminate bottlenecks, and reclaim hours
                  every week without writing a single line of code.
                </p>
                <span className="feature-card__tag">Automation</span>
              </article>

              <article className="feature-card feature-card--accent">
                <div className="feature-card__icon" aria-hidden="true">
                  🔮
                </div>
                <h3 className="feature-card__title">AI Insights Engine</h3>
                <p className="feature-card__desc">
                  Surface hidden patterns and predict blockers before they
                  happen. Our AI analyzes your team's data in real time and
                  delivers recommendations that actually matter.
                </p>
                <span className="feature-card__tag">
                  Artificial Intelligence
                </span>
              </article>

              <article className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  🔗
                </div>
                <h3 className="feature-card__title">Deep Integrations</h3>
                <p className="feature-card__desc">
                  Connect 200+ tools you already use — Slack, GitHub, Notion,
                  Figma, and more. Nexlify becomes the central nervous system of
                  your entire tech stack.
                </p>
                <span className="feature-card__tag">Integrations</span>
              </article>
            </div>
          </div>
        </section>

        {/* PRODUCT IMAGE */}
        <section className="showcase">
          <div className="container showcase__inner">
            <p className="section-eyebrow">In action</p>
            <h2 className="section-heading">
              See every detail. Control everything.
            </h2>
            <div className="showcase__frame">
              <div className="showcase__bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <img
                src="https://placehold.co/1200x640/0f0f13/5b5ef4?text=Full+Platform+View&font=raleway"
                alt="Full Nexlify platform screenshot"
                className="showcase__image"
                width={1200}
                height={640}
              />
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="cta-band">
          <div className="container cta-band__inner">
            <h2 className="cta-band__heading">
              Ready to transform how you work?
            </h2>
            <p className="cta-band__sub">
              Join 40,000+ teams already shipping faster with Nexlify.
            </p>
            <a href="#" className="btn btn--primary btn--large">
              Start for Free →
            </a>
          </div>
          <div className="cta-band__glow" aria-hidden="true" />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="container footer__inner">
          <div className="footer__brand">
            <a href="#" className="header__logo footer__logo">
              <span className="header__logo-mark">◈</span>
              <span className="header__logo-text">Nexlify</span>
            </a>
            <p className="footer__tagline">
              The modern productivity platform for ambitious teams.
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <h4 className="footer__col-title">Product</h4>
              <a href="#" className="footer__link">
                Features
              </a>
              <a href="#" className="footer__link">
                Pricing
              </a>
              <a href="#" className="footer__link">
                Changelog
              </a>
              <a href="#" className="footer__link">
                Roadmap
              </a>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Company</h4>
              <a href="#" className="footer__link">
                About
              </a>
              <a href="#" className="footer__link">
                Blog
              </a>
              <a href="#" className="footer__link">
                Careers
              </a>
              <a href="#" className="footer__link">
                Press
              </a>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Contact</h4>
              <a href="mailto:hello@nexlify.io" className="footer__link">
                hello@nexlify.io
              </a>
              <a href="tel:+18005550199" className="footer__link">
                +1 (800) 555-0199
              </a>
              <div className="footer__socials">
                <a href="#" className="footer__social" aria-label="Twitter / X">
                  𝕏
                </a>
                <a href="#" className="footer__social" aria-label="LinkedIn">
                  in
                </a>
                <a href="#" className="footer__social" aria-label="GitHub">
                  ⌥
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="container footer__bottom-inner">
            <p className="footer__copy">
              © {new Date().getFullYear()} Nexlify, Inc. All rights reserved.
            </p>
            <div className="footer__legal">
              <a href="#" className="footer__link">
                Privacy
              </a>
              <a href="#" className="footer__link">
                Terms
              </a>
              <a href="#" className="footer__link">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
