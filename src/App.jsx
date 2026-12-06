
import { useState } from 'react'
import './App.css'
const isNotFound =
  window.location.pathname !== '/'

const categories = [
  'All',
  'Children',
  'Family',
  'Graduation',
  'Photoshoots',
  'Pregnancy',
]

const photos = [
  // CHILDREN
 {
  category: 'Children',
  image: '/images/photography/children/image 1.jpg',
},
  ...Array.from({ length: 8 }, (_, i) => ({
    category: 'Children',
    image: `/images/photography/children/image ${i + 2}.jpg`,
  })),

  // FAMILY
  ...Array.from({ length: 5 }, (_, i) => ({
    category: 'Family',
    image: `/images/photography/family/fam ${i + 1}.jpg`,
  })),

  // GRADUATION
  ...Array.from({ length: 8 }, (_, i) => ({
    category: 'Graduation',
    image: `/images/photography/graduation/grad ${i + 1}.jpg`,
  })),

  // PHOTOSHOOTS
  ...Array.from({ length: 15 }, (_, i) => ({
    category: 'Photoshoots',
    image: `/images/photography/photo%20shoots/ps ${i + 1}.jpg`,
  })),

  // PREGNANCY
  ...Array.from({ length: 5 }, (_, i) => ({
    category: 'Pregnancy',
    image: `/images/photography/pregnancy/pre ${i + 1}.jpg`,
  })),
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory)

      if (isNotFound) {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Oops! This page doesn't exist.</h2>
      <p>The page you are looking for may have moved or is unavailable.</p>
      <a href="/">Back to Home</a>
    </div>
  )
}
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
  <img
    src="/images/jamilah-logo.png"
    alt="Jamilah Ubaji Photography"
    className="navbar-logo"
  />
</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Book a Session
        </a>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">JAMILAH UBAJI PHOTOGRAPHY</p>

            <h1>
              Every picture
              <br />
              tells a story.
            </h1>

            <p className="hero-description">
              Capturing beautiful moments and turning them into
              timeless memories.
            </p>

            <a href="#portfolio" className="hero-button">
              Explore Portfolio
            </a>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="portfolio">
          <p className="eyebrow">A COLLECTION OF MOMENTS</p>

          <h2>Selected Works</h2>

          <p className="portfolio-description">
            Explore the art of photography through my lens.
          </p>

          {/* CATEGORY FILTERS */}
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? 'filter active' : 'filter'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PHOTO GRID */}
          <div className="gallery-grid">
            {filteredPhotos.map((photo, index) => (
              <button
                className="gallery-item"
                key={`${photo.category}-${index}`}
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`View ${photo.category} photograph`}
              >
                <img
                  src={photo.image}
                  alt={`${photo.category} photography`}
                  loading="lazy"
                />

                <span className="gallery-caption">
                  {photo.category}
                </span>
              </button>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <p className="gallery-empty">
              No photographs available in this category yet.
            </p>
          )}
        </section>

        <section id="about" className="about">
  <div className="about-container">
    <div className="about-content">
      <p className="eyebrow">GET TO KNOW ME</p>

      <h2>Behind the Camera</h2>

      <h3>Capturing Moments. Creating Memories. Telling Stories.</h3>

      <p>
        With over 10 years of professional photography experience,
        Jamilah Ubaji is passionate about capturing life's beautiful
        moments and transforming them into timeless memories.
      </p>

      <p>
        From the innocence of childhood and the warmth of family
        connections to the excitement of graduation, beautiful
        portraits and the journey of motherhood, every photograph
        is approached with creativity, attention to detail and
        a commitment to excellence.
      </p>

      <p>
        Her goal is simple: to make every moment worth remembering
        through beautiful, meaningful photography.
      </p>

      <h4>Every moment has a story. Let us capture yours.</h4>
    </div>
  </div>
</section>

        {/* SERVICES */}
        <section id="services" className="services">
          <p className="eyebrow">WHAT I OFFER</p>
          <h2>Photography Services</h2>

          <div className="service-list">
            <p>Children Photography</p>
            <p>Family Photography</p>
            <p>Graduation Photography</p>
            <p>Portraits & Photoshoots</p>
            <p>Maternity Photography</p>
          </div>
        </section>

       <section id="contact" className="contact">
  <p className="eyebrow">LET'S CREATE SOMETHING BEAUTIFUL</p>
  <h2>Book a Session</h2>

  <p>
    Have a special moment you'd love to capture?
    Get in touch and let's make it memorable.
  </p>

  <div className="contact-buttons">
    <a
      href="https://wa.me/2348120640527"
      target="_blank"
      rel="noreferrer"
      className="contact-button whatsapp-button"
    >
      Book via WhatsApp
    </a>

    <a
      href="mailto:jamilahsulaimanubaji@gmail.com"
      className="contact-button email-button"
    >
      Send an Email
    </a>
  </div>
</section>
      </main>

      {/* FOOTER */}
      <footer>
        <p>© {new Date().getFullYear()} Jamilah Ubaji Photography.</p>
        <p>All Rights Reserved.</p>
      </footer>

      {/* PHOTO VIEWER */}
      {selectedPhoto && (
        <div
          className="lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photograph"
          >
            ×
          </button>

          <img
            src={selectedPhoto.image}
            alt={`${selectedPhoto.category} photography`}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{selectedPhoto.category}</p>
        </div>
      )}
    </>
  )
}

export default App
