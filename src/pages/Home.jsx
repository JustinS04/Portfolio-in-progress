import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PolaroidCard from '../components/PolaroidCard';
import ProjectModal from '../components/ProjectModal';
import { RESUME_FILENAME, RESUME_PDF } from '../constants/assets';

const PATH_TO_SECTION = {
  '/': 'top',
  '/about': 'about',
  '/story': 'narrative',
  '/work': 'work',
  '/bets': 'bets',
  '/hello': 'hello',
};

export default function Home() {
  const location = useLocation();
  const [modalId, setModalId] = useState(null);

  useEffect(() => {
    const sectionId = PATH_TO_SECTION[location.pathname] ?? 'top';
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [location.pathname]);

  return (
    <>
      <main>
        <section className="hero" id="top">
          <div className="hero-content hero-content--full">
            <p className="location-tag">Based in Warwick, UK</p>
            <h1>
              <span className="italic text-terracotta">Justin</span> Seh G-Ern
            </h1>
            <p className="hero-lead">
              I bridge the gap between complex technology and strategic business growth. I am a builder, a product
              strategist, and a tech consultant who thrives at the intersection of computer science and finance. I
              decode complex systems into actionable, human-centric solutions.
            </p>
            <div className="hero-actions">
              <Link to="/work" className="hero-cta hero-cta--primary">
                View my work
              </Link>
              <a
                href={RESUME_PDF}
                className="hero-cta hero-cta--secondary"
                download={RESUME_FILENAME}
              >
                Download résumé
              </a>
            </div>
            <div className="hero-links">
              <a
                href="https://www.linkedin.com/in/justingern/"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/just04_/"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner">
            <div className="about-photo">
              <PolaroidCard />
            </div>
            <div className="about-copy">
              <h2 className="section-heading">A bit about me</h2>
              <p>
                💼 Throughout my career journey, I discovered I genuinely enjoy talking to people and closing deals. It
                taught me that communication is not only conversation: it is about creating trust and solving real
                problems that make someone&apos;s day. That mindset has shaped how I see work and culture today.
              </p>
              <p>
                🌱 As I entered university, my skills and interests drew me toward{' '}
                <strong className="about-emphasis">consulting, strategy, and product</strong> roles. I have interned as
                a <strong className="about-emphasis">Business Analyst at JurisTech</strong> and{' '}
                <strong className="about-emphasis">Product Management at Ant International</strong>, and I am now
                exploring similar opportunities where I can grow and contribute alongside a strong team.
              </p>
              <p>
                🇬🇧 Currently based in Warwick, UK, I am also learning to enjoy life beyond work: reading, singing,
                travelling, and recently trying out acting and snowboarding (very fun).
              </p>
              <p>
                Whether it is playing a Trinity Grade 6 piece on the piano, spiking a volleyball, or wandering through
                a new city, I am always looking for the next challenge to throw myself into.
              </p>
            </div>
          </div>
        </section>

        <section className="narrative-section" id="narrative">
          <div className="narrative-inner">
            <h2 className="section-heading section-heading--center">The narrative thread</h2>
            <p className="narrative-prose">
              My journey did not start in a server room; it started on the ground in sales, where I learned that the
              foundation of any success is deeply understanding what people need. That obsession with user-centric
              problem solving naturally pulled me into technology and business analysis, translating complex stakeholder
              friction into clean software requirements. That evolved into shaping product strategy for global payment
              ecosystems. Sales taught me to listen, tech gave me the tools to build, and product strategy taught me
              how to scale.
            </p>
          </div>
        </section>

        <section className="work-section" id="work">
          <h2 className="section-title">The work</h2>
          <p className="work-intro">Case studies—impact and outcomes, not job entries.</p>
          <div className="project-grid">
            <button
              type="button"
              className="project-card sage-bg"
              onClick={() => setModalId('ant')}
            >
              <span className="role">Product &amp; payments</span>
              <h3>Designing global payment ecosystems</h3>
              <p className="project-card__org">Ant International</p>
              <p>
                Omnichannel payment integrations and regional expansion strategy across Southeast Asia and beyond.
              </p>
              <span className="read-more">Read the story →</span>
            </button>
            <button
              type="button"
              className="project-card terracotta-bg"
              onClick={() => setModalId('angola')}
            >
              <span className="role">Data transformation</span>
              <h3>Driving data transformation for impact</h3>
              <p className="project-card__org">Angola Hunger Relief · 180DC</p>
              <p>End-to-end data strategy and Google Workspace workflows for humanitarian reporting.</p>
              <span className="read-more">Read the story →</span>
            </button>
            <button type="button" className="project-card mustard-bg" onClick={() => setModalId('mcs')}>
              <span className="role">Community building</span>
              <h3>Scaling community from zero to 300+</h3>
              <p className="project-card__org">Monash Consulting Society</p>
              <p>Founded the society, secured funding, and launched pro bono consulting with firm partners.</p>
              <span className="read-more">Read the story →</span>
            </button>
            <button
              type="button"
              className="project-card sage-bg project-card--alt"
              onClick={() => setModalId('juris')}
            >
              <span className="role">Product ownership</span>
              <h3>Empowering FinTech solutions</h3>
              <p className="project-card__org">JurisTech</p>
              <p>Feature delivery as product owner: requirements, user stories, and SQL validation.</p>
              <span className="read-more">Read the story →</span>
            </button>
          </div>
        </section>

        <section className="bets-section" id="bets">
          <div className="bets-inner">
            <h2 className="section-heading">The bets</h2>
            <p className="bets-prose">
              I am betting on the fusion of robust data architecture and intuitive product design. The future belongs to
              those who can speak the languages of both the engineer and the executive. My focus moving forward is on
              technology consulting and quantitative product strategy—building systems that are not just functionally
              superior, but strategically transformative.
            </p>
          </div>
        </section>

        <section className="cta-section" id="hello">
          <h2 className="cta-title">Say hello</h2>
          <p className="cta-lead">Let&apos;s build something great together.</p>
          <div className="cta-links">
            <a href="mailto:justingern04@gmail.com" className="cta-link">
              justingern04@gmail.com
            </a>
            <span className="cta-sep">·</span>
            <a
              href="https://www.linkedin.com/in/justingern/"
              className="cta-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span className="cta-sep">·</span>
            <a
              href="https://www.instagram.com/just04_/"
              className="cta-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <span className="cta-sep">·</span>
            <a href={RESUME_PDF} className="cta-link" download={RESUME_FILENAME}>
              Résumé
            </a>
          </div>
        </section>
      </main>

      <ProjectModal projectId={modalId} onClose={() => setModalId(null)} />

      <footer className="footer">
        <p className="footer-note">Justin Seh G-Ern · Portfolio</p>
      </footer>
    </>
  );
}
