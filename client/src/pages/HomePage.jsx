import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { publicApi } from '../api/client';
import SectionTitle from '../components/SectionTitle';
import { fadeUp, stagger } from '../utils/animations';
import fallbackSiteData from '../data/fallbackSiteData';

const getFileOrigin = () => {
  if (import.meta.env.VITE_FILE_BASE_URL) {
    return import.meta.env.VITE_FILE_BASE_URL;
  }

  if (typeof window !== 'undefined') {
    const { origin, hostname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:5000';
    }
    return origin;
  }

  return '';
};

const API_ORIGIN = getFileOrigin();
const Motion = motion;

const initialForm = {
  childName: '',
  age: '',
  guardianName: '',
  email: '',
  phone: '',
  city: '',
  preferredProgram: '',
  notes: '',
};

const resolveImage = (src) => {
  if (!src) return '';
  if (src.startsWith('/uploads/')) {
    return `${API_ORIGIN}${src}`;
  }
  return src;
};

function HomePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFallbackMode, setIsFallbackMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [siteData, setSiteData] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await publicApi.getSiteData();
        setSiteData(data);
        setIsFallbackMode(false);
      } catch {
        setSiteData(fallbackSiteData);
        setIsFallbackMode(true);
        setError('');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const sections = useMemo(() => siteData?.sections || [], [siteData]);

  const sectionByKey = (key) => sections.find((section) => section.key === key);

  const whoWeAre = sectionByKey('who-we-are');
  const whatWeDo = sectionByKey('what-we-do');
  const missionVision = sectionByKey('mission-vision');
  const teamSection = sectionByKey('about-team');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    try {
      const payload = {
        ...form,
        age: Number(form.age),
      };

      const { data } = await publicApi.submitRegistration(payload);
      setSubmitMessage(data.message || 'Registration submitted successfully.');
      setForm(initialForm);
    } catch (err) {
      const message = !err?.response
        ? `Registration server is currently unavailable. Please contact ${siteData?.config?.contactPhone || 'our team'} to register.`
        : err?.response?.data?.message ||
          err?.response?.data?.errors?.[0]?.msg ||
          'Registration failed. Please check the form and try again.';
      setSubmitMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="page-loader">
        <div className="spinner" />
        <p>Loading Limitless Art...</p>
      </main>
    );
  }

  if (error && !siteData) {
    return (
      <main className="page-loader">
        <p>{error}</p>
      </main>
    );
  }

  return (
    <>
      <header className="top-nav">
        <div className="container nav-inner">
          <a href="#home" className="brand" onClick={closeMobileMenu}>
            <img src={resolveImage(siteData?.config?.logo)} alt="Limitless Art logo" />
            <span>{siteData?.config?.organizationName}</span>
          </a>

          <button
            type="button"
            className={`nav-toggle${isMobileMenuOpen ? ' is-open' : ''}`}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="primary-nav" className={isMobileMenuOpen ? 'open' : ''}>
            <a href="#who-we-are" onClick={closeMobileMenu}>
              Who We Are
            </a>
            <a href="#what-we-do" onClick={closeMobileMenu}>
              What We Do
            </a>
            <a href="#about-team" onClick={closeMobileMenu}>
              About Team
            </a>
            <a href="#gallery" onClick={closeMobileMenu}>
              Gallery
            </a>
            <a href="#workshop" onClick={closeMobileMenu}>
              Workshop
            </a>
            <a href="#registration" onClick={closeMobileMenu}>
              Registration
            </a>
            <a href="#mission-vision" onClick={closeMobileMenu}>
              Mission & Vision
            </a>
            <a href="#registration" className="mobile-cta" onClick={closeMobileMenu}>
              Join Now
            </a>
          </nav>

          <a href="#registration" className="btn-primary small nav-cta">
            Join Now
          </a>
        </div>
      </header>

      <main id="home">
        {isFallbackMode ? (
          <section className="alert-banner">
            <div className="container">
              <p>
                Live server is temporarily unreachable. Showing offline content.
              </p>
            </div>
          </section>
        ) : null}

        <section className="hero-section">
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-eyebrow">Inclusive Art & Skill Development</p>
              <h1>{siteData?.config?.heroTitle}</h1>
              <p>{siteData?.config?.heroSubtitle}</p>

              <div className="hero-meta">
                <span>Founder: {siteData?.config?.founder}</span>
                <span>Phone: {siteData?.config?.contactPhone}</span>
                <span>Email: {siteData?.config?.contactEmail}</span>
                <span>Instagram: @{siteData?.config?.instagram}</span>
              </div>

              <div className="hero-actions">
                <a href="#registration" className="btn-primary">
                  Register Child
                </a>
                <a href="#who-we-are" className="btn-secondary">
                  Explore Sections
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
            >
              <img
                src={resolveImage(siteData?.config?.heroImage)}
                alt="Mentor helping a child with drawing"
              />
            </motion.div>
          </div>
        </section>

        <section id="who-we-are" className="content-section section-soft">
          <div className="container">
            <SectionTitle
              eyebrow="Who We Are"
              title={whoWeAre?.title}
              description={whoWeAre?.description}
            />

            <div className="split-layout">
              <motion.div
                className="media-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <img src={resolveImage(whoWeAre?.image)} alt="Who we are visual" />
              </motion.div>

              <motion.div
                className="panel-list"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {whoWeAre?.highlights?.map((item) => (
                  <motion.div key={item} className="chip" variants={fadeUp}>
                    {item}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="cards-grid cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {whoWeAre?.cards?.map((card) => (
                <motion.article className="info-card" key={card.title} variants={fadeUp}>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="what-we-do" className="content-section">
          <div className="container">
            <SectionTitle
              eyebrow="What We Do"
              title={whatWeDo?.title}
              description={whatWeDo?.description}
            />

            <motion.div
              className="flow-steps"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {whatWeDo?.highlights?.map((step, index) => (
                <motion.div key={step} className="flow-item" variants={fadeUp}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{step}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="cards-grid cols-2"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {whatWeDo?.cards?.map((card) => (
                <motion.article key={card.title} className="info-card" variants={fadeUp}>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="mission-vision" className="content-section section-soft">
          <div className="container">
            <SectionTitle
              eyebrow="Mission & Vision"
              title={missionVision?.title}
              description={missionVision?.description}
            />

            <div className="split-layout reverse">
              <motion.div
                className="panel-stack"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {missionVision?.cards?.map((card) => (
                  <motion.article className="info-card" key={card.title} variants={fadeUp}>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </motion.article>
                ))}
              </motion.div>

              <motion.div
                className="media-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <img
                  src={resolveImage(missionVision?.image)}
                  alt="Mission and vision visual"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about-team" className="content-section">
          <div className="container">
            <SectionTitle
              eyebrow="About Our Team"
              title={teamSection?.title || 'About Our Team'}
              description={teamSection?.description}
            />

            <motion.div
              className="cards-grid cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {siteData?.team?.map((member) => (
                <motion.article key={member._id} className="team-card" variants={fadeUp}>
                  <img src={resolveImage(member.image)} alt={member.name} />
                  <h3>{member.role}</h3>
                  <h4>{member.name}</h4>
                  <p>{member.bio}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="gallery" className="content-section section-soft">
          <div className="container">
            <SectionTitle
              eyebrow="Gallary"
              title="Gallery"
              description="Moments from workshops, mentoring sessions, and student practice spaces."
            />

            <motion.div
              className="gallery-grid"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {siteData?.gallery?.map((item) => (
                <motion.figure className="gallery-card" key={item._id} variants={fadeUp}>
                  <img src={resolveImage(item.image)} alt={item.title} />
                  <figcaption>
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="workshop" className="content-section">
          <div className="container">
            <SectionTitle
              eyebrow="Workshop"
              title="Upcoming Workshops"
              description="Open sessions with adaptive pedagogy and personalized support."
            />

            <motion.div
              className="cards-grid cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {siteData?.workshops?.map((workshop) => (
                <motion.article className="workshop-card" key={workshop._id} variants={fadeUp}>
                  <img src={resolveImage(workshop.image)} alt={workshop.title} />
                  <div>
                    <h3>{workshop.title}</h3>
                    <p>{workshop.summary}</p>
                    <ul>
                      <li>
                        <strong>Date:</strong>{' '}
                        {new Date(workshop.scheduleDate).toLocaleDateString()}
                      </li>
                      <li>
                        <strong>Venue:</strong> {workshop.venue}
                      </li>
                      <li>
                        <strong>Seats:</strong> {workshop.seats}
                      </li>
                    </ul>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="content-section section-soft">
          <div className="container">
            <SectionTitle
              eyebrow="Latest Updates"
              title="Posts & Impact Stories"
              description="News, outcomes, and collaboration highlights from Limitless Art."
            />
            <motion.div
              className="cards-grid cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {siteData?.posts?.map((post) => (
                <motion.article key={post._id} className="post-card" variants={fadeUp}>
                  <img src={resolveImage(post.image)} alt={post.title} />
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="registration" className="content-section">
          <div className="container registration-wrap">
            <div className="registration-copy">
              <SectionTitle
                eyebrow="Registration"
                title="Enroll for Programs"
                description={siteData?.config?.registrationIntro}
              />
              <p>
                Reach out if you are a school, NGO, CSR team, or community group and want
                to collaborate for inclusive creative learning.
              </p>
            </div>

            <motion.form
              className="registration-form"
              onSubmit={handleRegister}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <label>
                Child Name
                <input
                  name="childName"
                  value={form.childName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Age
                <input
                  type="number"
                  name="age"
                  min="3"
                  max="30"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Guardian Name
                <input
                  name="guardianName"
                  value={form.guardianName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Phone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                City
                <input name="city" value={form.city} onChange={handleChange} />
              </label>

              <label>
                Preferred Program
                <select
                  name="preferredProgram"
                  value={form.preferredProgram}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a program</option>
                  <option value="Art Workshops">Art Workshops</option>
                  <option value="Structured Art Courses">Structured Art Courses</option>
                  <option value="Pilot Programs">Pilot Programs</option>
                  <option value="Psychological Support">Psychological Support</option>
                </select>
              </label>

              <label className="full-width">
                Notes
                <textarea
                  name="notes"
                  rows="4"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Tell us about the child's interests and support needs."
                />
              </label>

              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Registration'}
              </button>

              {submitMessage ? <p className="form-message">{submitMessage}</p> : null}
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <h3>{siteData?.config?.organizationName}</h3>
            <p>{siteData?.config?.tagline}</p>
          </div>
          <div>
            <p>{siteData?.config?.contactEmail}</p>
            <p>{siteData?.config?.contactPhone}</p>
            <p>@{siteData?.config?.instagram}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default HomePage;
