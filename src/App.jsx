import './App.css'

const featureCards = [
  {
    image: '/assets/18_pexels_ekamelev_8169649_1.png',
    title: 'Micro LED Technology',
    text: 'The finest level of detail and color accuracy in pure black.',
  },
  {
    image: '/assets/21_pexels_pixabay_163235_1.png',
    title: 'One-of-a-kind Visuals',
    text: 'Brilliance in every pixel with vibrant colors and rich textures.',
  },
  {
    image: '/assets/24_pexels_tracehudson_2896668_1.png',
    title: 'Infinity Design',
    text: 'A sleek and seamless finish that integrates with any space.',
  },
  {
    image: '/assets/27_florida_map_acrylic_1125_1.png',
    title: 'Total UX',
    text: 'Professional management with sophisticated design.',
  },
]

const techSections = [
  {
    title: 'Black Seal Technology',
    text: 'The fusion of an exceptionally black base with specialized black seal technology delivers deep black levels for intense contrast and immaculate detail.',
    image: '/assets/48_group_19.png',
  },
  {
    title: 'Ultra Chroma Technology',
    text: 'The Wall\'s inherent color qualities produce vibrant and natural colors for an awe-inspiring visual experience, bringing details to life like never before.',
    image: '/assets/61_group_20.png',
  },
  {
    title: 'AI Upscaling Technology',
    text: 'An intuitive resolution-to-screen size adaptation powered by the Quantum Processor Flex delivers a perfect view of reality in any size for a truly immersive experience.',
    image: '/assets/74_group_21.png',
  },
  {
    title: 'Quantum HDR Technology',
    text: 'Boasting the industry’s best picture quality engine, The Wall utilises advanced HDR picture refinement technologies to render optimum peak brightness and contrast in every single scene.',
    image: '/assets/103_frame_29.png',
  },
]

const applications = [
  {
    title: 'For Living',
    text: 'Distinguished and refined, the Wall Series adds an elegant atmosphere to any space, designed to defy the limits of visual innovation.',
    image: '/assets/109_samsung_microled_2_e1607550164517_1.png',
  },
  {
    title: 'For Business',
    text: 'Illuminates the value of your business with an immersive visual experience that makes every point feel more real.',
    image: '/assets/118_samsung_microled_2_e1607550164517_1.png',
  },
]

const industries = [
  {
    title: 'Automotive',
    text: 'Showcase vehicle design and performance in stunning visual clarity at scale, compelling customers to get behind the wheel from the showroom.',
    image: '/assets/204_frame_31.png',
  },
  {
    title: 'Control Room',
    text: 'Ensure decision makers are empowered with secure, crystal clear information in real-time, supported by 24/7 performance.',
    image: '/assets/206_frame_32.png',
    reverse: true,
  },
  {
    title: 'Corporate',
    text: 'The Wall is the standout centerpiece for luxury lobby or boardroom, allowing you to highlight your values and communicate in profound ways.',
    image: '/assets/215_frame_31.png',
  },
  {
    title: 'Retail',
    text: 'Entice customers into stores and increase revenue with eye-catching branding and experiential retail designs.',
    image: '/assets/217_frame_32.png',
    reverse: true,
  },
  {
    title: 'Residential',
    text: 'Distinguish your residence and intrigue guests with an elegant centerpiece engineered to defy the limits of visual innovation.',
    image: '/assets/226_frame_31.png',
  },
  {
    title: 'Studio',
    text: 'The Wall is built for virtually any studio environment, ensuring accurate and efficient content during live broadcasts or virtual production for a smooth, seamless delivery.',
    image: '/assets/228_frame_32.png',
    reverse: true,
  },
]

const products = [
  { title: 'The Wall (P1.2)', image: '/assets/153_layer_1.png' },
  { title: 'The Wall (P1.6)', image: '/assets/160_layer_1.png' },
  {
    title: 'The Wall - Remote Power Ready (P0.84) (TAA-Compliant†)',
    image: '/assets/167_layer_1.png',
  },
  {
    title: 'The Wall - Remote Power Ready (P1.2) (TAA-Compliant†)',
    image: '/assets/167_layer_1.png',
  },
  {
    title: 'The Wall - Remote Power Ready (P1.6) (TAA-Compliant†)',
    image: '/assets/167_layer_1.png',
  },
  {
    title: 'The Wall Professional Bundle - F-IW008J',
    image: '/assets/167_layer_1.png',
  },
]

const otherOptions = [
  {
    title: 'The Wall (All-in-One Series)',
    text: 'Speaker and Control Unit In-Built',
    note: '110-inch 2K | 146-inch 2K | 146-inch 4K',
    image: '/assets/127_layer_1.png',
    action: 'Get Quote',
  },
  {
    title: 'The Wall (Custom-In Wall Series)',
    text: 'Speaker and Control Unit Sold Separately',
    note: 'Customizable To Your Imagination',
    image: '/assets/138_layer_1.png',
  },
]

const galleryImages = [
  '/assets/272_frame_46.png',
  '/assets/270_frame_45.png',
  '/assets/274_frame_47.png',
  '/assets/276_frame_48.png',
  '/assets/278_frame_49.png',
  '/assets/280_frame_50.png',
]

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 20h14a1 1 0 0 0 1-1v-2h-2v1H6v-1H4v2a1 1 0 0 0 1 1Zm7-16a1 1 0 0 0-1 1v8.59l-2.29-2.3-1.42 1.42L12 17l4.71-4.29-1.42-1.42L13 13.59V5a1 1 0 0 0-1-1Z" />
    </svg>
  )
}

function SocialIcon({ type }) {
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0H5C2.2 0 0 2.2 0 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5V5c0-2.8-2.2-5-5-5ZM8 19H5V8h3v11ZM6.5 6.7A1.8 1.8 0 1 1 6.5 3a1.8 1.8 0 0 1 0 3.7ZM19 19h-3v-5.8c0-1.4-.5-2.3-1.8-2.3-1 0-1.6.7-1.8 1.4-.1.2-.1.5-.1.8V19h-3s0-10.2 0-11h3v1.7c.4-.8 1.2-1.9 3-1.9 2.2 0 3.7 1.4 3.7 4.5V19Z" />
      </svg>
    )
  }

  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12C22 6.5 17.5 2 12 2S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H8v-2.9h2.4V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.7.1 4.8 0 3.2 0 3.6-.1 4.9-.1 3.2-1.6 4.8-4.9 4.9-1.3.1-1.7.1-4.9.1-3.2 0-3.6 0-4.9-.1-3.3-.1-4.8-1.7-4.9-4.9C2.1 15.6 2 15.2 2 12c0-3.1 0-3.5.1-4.8.1-3.2 1.6-4.8 4.9-4.9 1.3-.1 1.7-.1 4.9-.1Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z" />
    </svg>
  )
}

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="section-inner topbar-inner">
          <div className="brand">The Wall</div>
          <nav className="topbar-nav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#applications">Applications</a>
            <a href="#products">Products</a>
            <a href="#resale">Resale</a>
          </nav>
          <button className="pill-button pill-button-light" type="button">
            Contact
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="about">
          <img
            className="hero-media"
            src="/assets/skate1.png"
            alt="Skater in motion behind the Samsung The Wall hero"
          />
          <div className="hero-overlay" />

          <aside className="social-rail" aria-label="Social links">
            <span className="rail-line" />
            <a href="#" aria-label="LinkedIn">
              <SocialIcon type="linkedin" />
            </a>
            <a href="#" aria-label="Facebook">
              <SocialIcon type="facebook" />
            </a>
            <a href="#" aria-label="Instagram">
              <SocialIcon type="instagram" />
            </a>
            <span className="rail-line" />
          </aside>

          <div className="section-inner hero-content">
            <div className="hero-copy">
              <h1>
                Samsung <span>the</span> Wall Series
              </h1>
              <p className="hero-models">110 2K <span>|</span> 146 2K <span>|</span> 146 4K</p>
            </div>

            <div className="hero-cta">
              <p className="hero-price">
                Offer Price : <strong>34,399 AED</strong>
              </p>
              <button className="pill-button pill-button-outline" type="button">
                Buy Now
              </button>
              <p className="hero-tag">World's first MICROLED technology</p>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="section-inner">
            <div className="section-heading section-heading-center">
              <p className="eyebrow">Key Features</p>
              <h2>Engineered for deep contrast, precision, and scale.</h2>
            </div>

            <div className="feature-grid">
              {featureCards.map((card) => (
                <article className="feature-card" key={card.title}>
                  <img src={card.image} alt={card.title} />
                  <div className="feature-overlay">
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-compact">
          <div className="section-inner showcase-block">
            <div className="showcase-video">
              <img src="/assets/38_frame_17.png" alt="The Wall showcase frame" />
              <button className="play-button" type="button" aria-label="Play showcase video">
                <span />
              </button>
            </div>
          </div>
        </section>

        <section className="section section-stack">
          <div className="section-inner stack-list">
            {techSections.map((item) => (
              <article className="stack-item" key={item.title}>
                <div className="section-heading section-heading-center narrow">
                  <p className="eyebrow">Technology</p>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </div>
                <div className="media-frame">
                  <img src={item.image} alt={item.title} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-apps" id="applications">
          {applications.map((application) => (
            <article className="application-panel" key={application.title}>
              <img src={application.image} alt={application.title} />
              <div className="application-gradient" />
              <div className="section-inner application-content">
                <div className="application-copy">
                  <h2>{application.title}</h2>
                  <p>{application.text}</p>
                  <button className="pill-button pill-button-ghost" type="button">
                    <DownloadIcon />
                    Download Brochure
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="section section-light industry-section">
          <div className="section-inner">
            <div className="industry-list">
              {industries.map((industry) => (
                <article
                  className={`industry-row ${industry.reverse ? 'industry-row-reverse' : ''}`}
                  key={industry.title}
                >
                  <img src={industry.image} alt={industry.title} />
                  <div className="industry-copy">
                    <h3>{industry.title}</h3>
                    <p>{industry.text}</p>
                    <button className="pill-button pill-button-dark-outline" type="button">
                      <DownloadIcon />
                      Download Brochure
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light catalog-section" id="products">
          <div className="section-inner">
            <div className="section-heading section-heading-center light-heading">
              <p className="eyebrow">Shop</p>
              <h2>Shop The Wall Products</h2>
            </div>

            <div className="product-grid">
              {products.map((product, index) => (
                <article className={`product-card ${index >= 3 ? 'product-card-offset' : ''}`} key={product.title}>
                  <div className="product-art">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <h3>{product.title}</h3>
                  <button className="pill-button pill-button-small pill-button-dark" type="button">
                    Buy Now
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light options-section">
          <div className="section-inner">
            <div className="section-heading section-heading-center light-heading">
              <p className="eyebrow">Explore</p>
              <h2>Explore Our Other Options</h2>
            </div>

            <div className="options-grid">
              {otherOptions.map((option) => (
                <article className="option-card" key={option.title}>
                  <div className="option-media">
                    <img src={option.image} alt={option.title} />
                  </div>
                  <div className="option-copy">
                    <h3>{option.title}</h3>
                    <p>{option.text}</p>
                    <span>{option.note}</span>
                    {option.action ? (
                      <button className="pill-button pill-button-dark-outline" type="button">
                        {option.action}
                      </button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark resale-section" id="resale">
          <div className="section-inner resale-inner">
            <h2>For Resale</h2>
            <div className="resale-image">
              <img src="/assets/237_group_18.png" alt="For resale showcase" />
            </div>

            <div className="resale-benefits">
              <h3>Benefits</h3>
              <div className="benefit-grid">
                {[
                  'Tailored Sales and Technical Support Services',
                  'Strategic Marketing and Branding Opportunities',
                  'Best Discounted Price',
                  'Exclusive Access To Cutting Edge Technology',
                ].map((benefit) => (
                  <div className="benefit-item" key={benefit}>
                    <span />
                    <p>{benefit}</p>
                  </div>
                ))}
              </div>
              <div className="center-actions">
                <button className="pill-button pill-button-outline" type="button">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-dark gallery-section">
          <div className="section-inner">
            <div className="section-heading section-heading-center">
              <p className="eyebrow">Gallery</p>
              <h2>Greatness In Any Space</h2>
            </div>

            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <img
                  key={image}
                  className={index === 1 ? 'gallery-feature' : ''}
                  src={image}
                  alt={`Gallery view ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-inner footer-grid">
          <div className="footer-contact">
            <div className="section-heading narrow">
              <p className="eyebrow">Contact</p>
              <h2>Get In Touch</h2>
              <p>
                Get In Touch With Our Sales Team To Discuss Tailored Solutions For Your Business. You Can Call{' '}
                <span>(866) 726-4249</span> To Talk To An Expert Now, Or Use The Form Below To Submit Your Requests.
              </p>
            </div>

            <div className="footer-details">
              <div>
                <DownloadIcon />
                <span>lorem ipsum @ gmail.com</span>
              </div>
              <div>
                <DownloadIcon />
                <span>888 55 6 11 23</span>
              </div>
              <div>
                <DownloadIcon />
                <span>Lorem Ipsum</span>
              </div>
            </div>
          </div>

          <div className="footer-form-panel">
            <h3>Message</h3>
            <form className="footer-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Mail" />
              <textarea rows="6" placeholder="Message" />
              <button className="pill-button pill-button-dark" type="button">
                Submit
              </button>
            </form>
          </div>
        </div>

        <div className="section-inner footer-bottom">
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <SocialIcon type="instagram" />
            </a>
            <a href="#" aria-label="Facebook">
              <SocialIcon type="facebook" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <SocialIcon type="linkedin" />
            </a>
          </div>

          <div className="footer-brand">The Wall</div>

          <nav className="footer-nav" aria-label="Footer">
            <a href="#about">Home</a>
            <a href="#features">Features</a>
            <a href="#products">Products</a>
            <a href="#about">About Us</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
