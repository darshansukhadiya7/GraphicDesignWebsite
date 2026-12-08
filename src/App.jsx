import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CircleArrowDown,
  X,
  MapPin,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Palette,
  Monitor,
  Handshake,
  Check,
  Star,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SectionHeading from './components/SectionHeading'
import ServiceCard from './components/ServiceCard'
import PortfolioCard from './components/PortfolioCard'
import ContactForm from './components/ContactForm'
import GoogleReviewsActions from './components/GoogleReviewsActions'
import {
  navItems,
  services,
  portfolioProjects,
  reasons,
  processSteps,
  brandConcepts,
  structuredData,
  contactEmail,
  contactWhatsappUrl,
} from './data/siteData'
import './styles/clientele.css'

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

const iconMap = {
  Sparkles,
  Palette,
  Monitor,
  Handshake,
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const [selectedDetail, setSelectedDetail] = useState(null)
  const [selectedContactService, setSelectedContactService] = useState('')
  const [activeGalleryImage, setActiveGalleryImage] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [showAllServices, setShowAllServices] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const servicesSectionRef = useRef(null)
  const shouldScrollToServicesRef = useRef(false)
  const portfolioSectionRef = useRef(null)
  const shouldScrollToPortfolioRef = useRef(false)
  const brandConceptSliderRef = useRef(null)
  const [activeBrandConceptIndex, setActiveBrandConceptIndex] = useState(0)
  const [brandConceptAtStart, setBrandConceptAtStart] = useState(true)
  const [brandConceptAtEnd, setBrandConceptAtEnd] = useState(false)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!showAllServices && shouldScrollToServicesRef.current) {
      shouldScrollToServicesRef.current = false
      servicesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [showAllServices])

  useEffect(() => {
    if (!showAllProjects && shouldScrollToPortfolioRef.current) {
      shouldScrollToPortfolioRef.current = false
      portfolioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [showAllProjects])

  useEffect(() => {
    if (!selectedDetail) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const galleryLength =
      selectedDetail.type === 'project'
        ? Math.min(selectedDetail.item.gallery?.length || 1, 8)
        : 0
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedDetail(null)
      if (galleryLength > 1 && event.key === 'ArrowRight') {
        setActiveGalleryImage((index) => (index + 1) % galleryLength)
      }
      if (galleryLength > 1 && event.key === 'ArrowLeft') {
        setActiveGalleryImage((index) => (index - 1 + galleryLength) % galleryLength)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedDetail])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return portfolioProjects
    return portfolioProjects.filter((project) => project.category === activeFilter)
  }, [activeFilter])
  const visibleServices = showAllServices ? services : services.slice(0, 6)
  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 6)
  const selectedGalleryImages =
    selectedDetail?.type === 'project'
      ? (selectedDetail.item.gallery || [selectedDetail.item.image]).slice(0, 8)
      : []

  const updateBrandConceptControls = () => {
    const slider = brandConceptSliderRef.current
    if (!slider) return

    const cards = slider.querySelectorAll('.industry-card')
    const firstCard = cards[0]
    if (!firstCard) return

    const gap = Number.parseFloat(getComputedStyle(slider).columnGap) || 0
    const step = firstCard.getBoundingClientRect().width + gap
    setActiveBrandConceptIndex(Math.min(cards.length - 1, Math.round(slider.scrollLeft / step)))
    setBrandConceptAtStart(slider.scrollLeft <= 5)
    setBrandConceptAtEnd(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5)
  }

  useEffect(() => {
    const slider = brandConceptSliderRef.current
    if (!slider) return

    updateBrandConceptControls()
    window.addEventListener('resize', updateBrandConceptControls)
    return () => window.removeEventListener('resize', updateBrandConceptControls)
  }, [])

  const slideBrandConcepts = (direction) => {
    const slider = brandConceptSliderRef.current
    const firstCard = slider?.querySelector('.industry-card')
    if (!slider || !firstCard) return

    const gap = Number.parseFloat(getComputedStyle(slider).columnGap) || 0
    slider.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    })
  }

  const selectBrandConcept = (index) => {
    const card = brandConceptSliderRef.current?.querySelectorAll('.industry-card')[index]
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="page-shell">
        <Navbar navItems={navItems} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />

        <main>
          <section id="home" className="hero-section">
            <div className="container hero-grid">
              <motion.div
                className="hero-copy"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <span className="eyebrow hero-eyebrow">CREATIVE DESIGN & PRINTING STUDIO</span>
                <motion.h1
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.18 } },
                  }}
                >
                  <motion.span
                    className="headline-line"
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                    }}
                  >
                    WE DESIGN.
                  </motion.span>
                  <motion.span
                    className="headline-line"
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                    }}
                  >
                    WE PRINT.
                  </motion.span>
                  <motion.span
                    className="headline-line headline-last"
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                    }}
                  >
                    <motion.span
                      className="headline-accent"
                      whileHover={{ scale: 1.06, rotate: -2 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                    >
                      BEYOND
                    </motion.span>
                  </motion.span>
                  <motion.span
                    className="headline-line headline-last"
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                    }}
                  >
                    <motion.span
                      className="headline-accent"
                      whileHover={{ scale: 1.06, rotate: -2 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                    >
                      IMAGINATION.
                    </motion.span>
                  </motion.span>
                </motion.h1>
                <p>
                  From creative brand identities and impactful packaging to digital designs and premium
                  print solutions, we bring your ideas to life with creativity, precision and purpose.
                </p>

                <div className="hero-actions">
                  <a href="#portfolio" className="primary-button">
                    Explore Our Work <ArrowRight size={18} />
                  </a>
                </div>

                <div className="hero-badges">
                  <span>Branding</span>
                  <span>Packaging</span>
                  <span>Digital Design</span>
                  <span>Printing</span>
                  <span>Web Design</span>
                </div>
              </motion.div>

              <div className="hero-visual">
                <div className="hero-visual-frame hero-design-stage" role="img" aria-label="A designer working on creative ideas at a desk">
                  <div className="hero-design-photo">
                    <img
                      className="hero-design-image"
                      src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85"
                      alt=""
                    />
                    <div className="hero-design-shade" aria-hidden="true" />
                    <span className="hero-design-tag">A&amp;M / VISUAL STUDIO</span>
                    <div className="hero-design-caption">
                      <span>CREATIVE PROCESS / 01</span>
                      <strong>Ideas into<br />identity.</strong>
                      <span>BRANDING · DIGITAL · PRINT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-indicator">
              <span>Scroll</span>
              <CircleArrowDown size={20} />
            </div>
          </section>

          <section id="about" className="content-section about-section">
            <div className="container">
              <motion.div {...reveal}>
                <SectionHeading
                  eyebrow="About A&M"
                  title="Beyond Imagination. Driven by Creativity."
                  description="At A&M Graphic Designers, we believe great design goes beyond aesthetics. It's about creating meaningful brand identities, communicating ideas and bringing visions to life through creative design and quality printing."
                />
              </motion.div>
              <div className="about-grid">
                <motion.div {...reveal} className="about-copy">
                  <p>
                    We are a creative design and printing studio dedicated to helping businesses build
                    a strong and lasting visual presence. From distinctive brand identities and
                    eye-catching packaging to impactful marketing materials and premium print
                    solutions, we turn creative ideas into meaningful experiences.
                  </p>
                  <p>
                    With a passion for design and an eye for detail, we bring together creativity,
                    innovation and precision to deliver solutions that reflect every brand&apos;s unique
                    personality.
                  </p>

                  <div className="about-pills">
                    <span>Creative Excellence</span>
                    <span>Thoughtful Design</span>
                    <span>Quality Printing</span>
                    <span>Attention to Detail</span>
                  </div>
                </motion.div>

                <motion.div {...reveal} className="about-visual">
                  <div className="image-collage">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                      alt="Design professionals collaborating"
                    />
                    <div className="quote-card">
                      <Star size={18} />
                      <p>
                        We design experiences that feel premium, purposeful, and unmistakably yours.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section id="what-we-do" ref={servicesSectionRef} className="content-section services-section">
            <div className="container">
              <SectionHeading
                eyebrow="What We Do"
                title="Creative Solutions. Complete Brand Experiences."
                description="From the first creative concept to the final printed product, we offer complete design and printing solutions that help businesses build their identity, communicate effectively and stand out."
                align="center"
              />

              <div className="service-grid">
                {visibleServices.map((service) => (
                  <ServiceCard
                    key={service.title}
                    service={service}
                    onOpen={(item) => setSelectedDetail({ type: 'service', item })}
                  />
                ))}
              </div>
              {services.length > 6 ? (
                <div className="load-more-wrap">
                  <button
                    type="button"
                    className="load-more-button"
                    onClick={() => {
                      if (showAllServices) shouldScrollToServicesRef.current = true
                      setShowAllServices((showAll) => !showAll)
                    }}
                    aria-expanded={showAllServices}
                  >
                    {showAllServices ? 'Show fewer services' : 'Load more services'}
                    <ArrowRight size={17} />
                  </button>
                </div>
              ) : null}
            </div>
          </section>

          <section id="portfolio" ref={portfolioSectionRef} className="content-section portfolio-section">
            <div className="container">
              <SectionHeading
                eyebrow="Our Work"
                title="Creative Work. Real Impact. Beyond Imagination."
                description="Explore a collection of creative projects where ideas take shape through thoughtful design, distinctive branding and quality printing. Every project reflects our commitment to creativity, detail and bringing brands to life."
                align="center"
              />

              <div className="portfolio-filters">
                {[
                  'All Projects',
                  'Logo Design',
                  'Business Stationery',
                  'Packaging',
                  'Social Media',
                  'Wristbands & I-cards',
                  'Brochure & Catalogues',
                  'Advertising',
                  'Web Design',
                ].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={filter === activeFilter ? 'filter active' : 'filter'}
                    onClick={() => {
                      setActiveFilter(filter)
                      setShowAllProjects(false)
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <motion.div layout className="portfolio-grid">
                {visibleProjects.map((project) => (
                  <PortfolioCard
                    key={project.title}
                    project={project}
                    onOpen={(item) => {
                      setActiveGalleryImage(0)
                      setSelectedDetail({ type: 'project', item })
                    }}
                  />
                ))}
              </motion.div>
              {filteredProjects.length > 6 ? (
                <div className="load-more-wrap">
                  <button
                    type="button"
                    className="load-more-button"
                    onClick={() => {
                      if (showAllProjects) shouldScrollToPortfolioRef.current = true
                      setShowAllProjects((showAll) => !showAll)
                    }}
                    aria-expanded={showAllProjects}
                  >
                    {showAllProjects ? 'Show fewer projects' : 'Load more projects'}
                    <ArrowRight size={17} />
                  </button>
                </div>
              ) : null}
            </div>
          </section>

          <section className="content-section why-section">
            <div className="container">
              <SectionHeading
                eyebrow="Why Choose A&M"
                title="More Than Design. We Create Brand Experiences."
                description="We combine creative thinking, professional design and quality printing to deliver complete visual solutions that help your brand stand out and make a lasting impression."
                align="center"
              />

              <div className="why-grid">
                {reasons.map((item, index) => {
                  const Icon = iconMap[item.icon]
                  return (
                    <motion.article
                      key={item.title}
                      className={`reason-card reason-card-${index + 1}`}
                      {...reveal}
                      whileHover={{ y: -8, rotate: index % 2 === 0 ? -1 : 1 }}
                    >
                      <span className="reason-index">0{index + 1}</span>
                      <div className="reason-icon">
                        <Icon size={18} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </section>

          <section id="process" className="content-section process-section">
            <div className="container">
              <SectionHeading
                eyebrow="How We Work"
                title="From Your Vision to Our Creation."
                description="Every great project begins with an idea. We follow a thoughtful and collaborative process to transform your requirements into creative designs and quality final deliverables."
                align="center"
              />

              <div className="process-timeline">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    className="process-item"
                    {...reveal}
                    transition={{ duration: 0.55, delay: index * 0.12 }}
                  >
                    <div className="step-badge">{step.step}</div>
                    <div className="step-copy">
                      <h3>{step.title}</h3>
                      <h4>{step.subtitle}</h4>
                      <p>{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="clientele" className="content-section clientele-section">
            <div className="container">
              <SectionHeading
                eyebrow="BRAND CONCEPT SHOWCASE"
                title="Designed to Make Brands Stand Out."
                description="Explore illustrative brand identity concepts created by A&M across diverse industries. These fictional sample identities are not client logos or endorsements."
                align="center"
              />

              <div id="industries" className="industry-carousel">
                <button
                  type="button"
                  className="industry-arrow"
                  onClick={() => slideBrandConcepts(-1)}
                  disabled={brandConceptAtStart}
                  aria-label="Previous brand concepts"
                >
                  <ChevronLeft size={20} />
                </button>
                <div
                  className="industry-scroller"
                  role="region"
                  aria-label="Illustrative brand identity concepts"
                  tabIndex={0}
                  ref={brandConceptSliderRef}
                  onScroll={updateBrandConceptControls}
                >
                  {brandConcepts.map((concept, index) => {
                    return (
                      <motion.article
                        key={concept.name}
                        className="industry-card"
                        aria-label={`Illustrative logo concept for ${concept.name}`}
                        {...reveal}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                        whileHover={{ y: -5 }}
                      >
                        <svg
                          className="concept-brand-image"
                          viewBox="0 0 120 120"
                          role="img"
                          aria-label={`${concept.name} illustrative logo`}
                        >
                          <circle cx="60" cy="60" r="57" fill={concept.background} />
                          <circle
                            cx="60"
                            cy="60"
                            r="49"
                            fill="none"
                            stroke={concept.color}
                            strokeOpacity="0.35"
                            strokeWidth="1.5"
                          />
                          <circle cx="60" cy="22" r="3" fill={concept.color} />
                          <text
                            x="60"
                            y="67"
                            fill={concept.color}
                            fontFamily="Space Grotesk, sans-serif"
                            fontSize={concept.monogram.length > 2 ? '22' : '30'}
                            fontWeight="700"
                            letterSpacing="-1.5"
                            textAnchor="middle"
                          >
                            {concept.monogram}
                          </text>
                          <path
                            d="M43 79h34"
                            stroke={concept.color}
                            strokeLinecap="round"
                            strokeOpacity="0.55"
                            strokeWidth="2"
                          />
                        </svg>
                      </motion.article>
                    )
                  })}
                </div>
                <button
                  type="button"
                  className="industry-arrow"
                  onClick={() => slideBrandConcepts(1)}
                  disabled={brandConceptAtEnd}
                  aria-label="Next brand concepts"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="industry-pagination" role="group" aria-label="Choose a brand concept">
                {brandConcepts.map((concept, index) => (
                  <button
                    key={concept.name}
                    type="button"
                    className={index === activeBrandConceptIndex ? 'active' : ''}
                    aria-label={`Show ${concept.name}`}
                    aria-current={index === activeBrandConceptIndex ? 'true' : undefined}
                    onClick={() => selectBrandConcept(index)}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="cta-section">
            <div className="container cta-inner">
              <motion.div {...reveal} className="cta-copy">
                <span className="eyebrow">LET&apos;S CREATE SOMETHING GREAT</span>
                <h2>
                  Have an Idea? <span>Let&apos;s Bring It to Life.</span>
                </h2>
                <p>
                  Whether you are starting a new business, building a brand or looking for creative
                  design and printing solutions, A&amp;M is here to turn your vision into reality.
                </p>
                <div className="hero-actions">
                  <a href="#get-in-touch" className="primary-button">
                    Talk to Our Team <ArrowRight size={18} />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="testimonials" className="content-section testimonials-section">
            <div className="container">
              <SectionHeading
                eyebrow="CLIENT TESTIMONIALS"
                title="Don&apos;t Just Take Our Word for It."
                description="The best reflection of our work comes from the people we work with. Here&apos;s what our clients have to say about their experience with A&M Graphic Designers."
                align="center"
              />
              <div className="testimonials-next-step">
                <h3>Your Brand Could Be Our Next Success Story.</h3>
                <p>
                  Client&apos;s original feedback about their experience working with A&amp;M, our
                  creativity, design quality, service and overall collaboration.
                </p>
                <GoogleReviewsActions />
              </div>
            </div>
          </section>

          <section id="get-in-touch" className="content-section contact-section">
            <div className="container">
              <motion.div {...reveal}>
                <SectionHeading
                  eyebrow="GET IN TOUCH"
                  title="Let's Create Something Extraordinary."
                  description="Have a project in mind? Whether it's branding, creative design, digital marketing or printing, we'd love to hear from you. Let's discuss your ideas and turn them into reality."
                  align="center"
                />
              </motion.div>
              <div className="contact-grid">
                <motion.div {...reveal} className="contact-copy">
                  <div className="contact-intro">
                    <span>Let&apos;s connect</span>
                    <h3>Great Ideas Start with a Conversation.</h3>
                    <p>
                      Tell us about your project, your goals and what you have in mind. We&apos;re here
                      to help bring your creative vision to life.
                    </p>
                  </div>
                  <div className="contact-details">
                    <div>
                      <div className="detail-icon">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <strong>A&amp;M Graphic Designers</strong>
                        <p>D-606, PNTC, Radio Mirchi Road, Prahladnagar, Ahmedabad- 380015.</p>
                      </div>
                    </div>

                    <div>
                      <div className="detail-icon">
                        <Phone size={18} />
                      </div>
                      <div>
                        <strong>CALL US</strong>
                        <a href="tel:+918980982919">+91 8980982919</a>
                        <a href="tel:+919081982919">+91 9081982919</a>
                      </div>
                    </div>

                    <div>
                      <div className="detail-icon">
                        <MessageCircle size={18} />
                      </div>
                      <div>
                        <strong>WHATSAPP</strong>
                        <a href={contactWhatsappUrl} target="_blank" rel="noreferrer">
                          +91 8980982919
                        </a>
                      </div>
                    </div>

                    <div>
                      <div className="detail-icon">
                        <Mail size={18} />
                      </div>
                      <div>
                        <strong>EMAIL US</strong>
                        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div {...reveal} className="contact-panel">
                  <ContactForm
                    selectedService={selectedContactService}
                    setSelectedService={setSelectedContactService}
                  />
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        <AnimatePresence>
          {selectedDetail ? (
            <motion.div
              className="project-modal-backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDetail(null)}
            >
              <motion.div
                className={`project-modal ${selectedDetail.type}-detail-modal`}
                role="dialog"
                aria-modal="true"
                aria-labelledby={selectedDetail.type === 'service' ? 'detail-modal-title' : undefined}
                aria-label={selectedDetail.type === 'project' ? 'Project photo gallery' : undefined}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close detail view"
                  onClick={() => setSelectedDetail(null)}
                >
                  <X size={18} />
                </button>
                <div className={`modal-media ${selectedDetail.type === 'project' ? 'project-gallery-media' : ''}`}>
                  {selectedDetail.type === 'project' ? (
                    <>
                      <div className="project-gallery-stage">
                        <img
                          src={selectedGalleryImages[activeGalleryImage]}
                          alt={`${selectedDetail.item.title} gallery image ${activeGalleryImage + 1}`}
                        />
                        {selectedGalleryImages.length > 1 ? (
                          <>
                            <button
                              type="button"
                              className="project-gallery-arrow previous"
                              aria-label="Previous gallery image"
                              onClick={() =>
                                setActiveGalleryImage(
                                  (index) => (index - 1 + selectedGalleryImages.length) % selectedGalleryImages.length,
                                )
                              }
                            >
                              <ChevronLeft size={20} />
                            </button>
                            <button
                              type="button"
                              className="project-gallery-arrow next"
                              aria-label="Next gallery image"
                              onClick={() =>
                                setActiveGalleryImage(
                                  (index) => (index + 1) % selectedGalleryImages.length,
                                )
                              }
                            >
                              <ChevronRight size={20} />
                            </button>
                          </>
                        ) : null}
                      </div>
                      {selectedGalleryImages.length > 1 ? (
                        <div className="project-gallery-thumbnails" aria-label="Gallery images">
                          {selectedGalleryImages.map((image, index) => (
                            <button
                              key={`${image}-${index}`}
                              type="button"
                              className={index === activeGalleryImage ? 'active' : ''}
                              aria-label={`Show gallery image ${index + 1}`}
                              aria-pressed={index === activeGalleryImage}
                              onClick={() => setActiveGalleryImage(index)}
                            >
                              <img src={image} alt="" loading="lazy" />
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <img src={selectedDetail.item.image} alt={selectedDetail.item.title} />
                      <div className="modal-image-caption">
                        <span>A&amp;M Graphic Designers</span>
                        <strong>{selectedDetail.item.accent}</strong>
                      </div>
                    </>
                  )}
                </div>
                {selectedDetail.type === 'service' ? (
                  <div className="modal-copy">
                    <span className="modal-tag">{selectedDetail.item.accent}</span>
                    <h3 id="detail-modal-title">{selectedDetail.item.title}</h3>
                    <p>{selectedDetail.item.description}</p>
                    <div className="service-detail-content">
                      <h4>What this service can include:</h4>
                      <ul className="modal-checks">
                        {selectedDetail.item.deliverables.map((deliverable) => (
                          <li key={deliverable}>
                            <Check size={14} /> {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href="#get-in-touch"
                      className="primary-button modal-cta"
                      onClick={() => {
                        setSelectedContactService(selectedDetail.item.title)
                        setSelectedDetail(null)
                      }}
                    >
                      Discuss a similar project <ArrowRight size={16} />
                    </a>
                  </div>
                ) : null}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  )
}

export default App
