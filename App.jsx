
import { useState } from "react";
import "./App.css";

import tuftingVideo from "./assets/tufting-process.mp4";
import creationsVideo from "./assets/rug-creations.mp4";
import workshopVideo from "./assets/workshop-experience.mp4";

import studioPhoto from "./assets/studio-branding.jpeg";
import yarnPhoto from "./assets/yarn-studio.jpeg";
import workshopOne from "./assets/workshop-one.jpeg";
import workshopTwo from "./assets/workshop-two.jpeg";

const workshops = [
  {
    name: "Small Frame",
    description: "Perfect for your first little masterpiece.",
    tag: "Cute & Compact",
    image: workshopOne,
  },
  {
    name: "Medium Frame",
    description: "More room for your creative ideas.",
    tag: "Fan Favourite",
    image: workshopTwo,
  },
  {
    name: "Large Frame",
    description: "Go big with your boldest designs.",
    tag: "Make It Big",
    image: yarnPhoto,
  },
];

const steps = [
  ["01", "Book your slot", "Choose your workshop and get ready."],
  ["02", "Design your rug", "Pick your design and favourite colours."],
  ["03", "Let's tuft!", "Create your rug with expert guidance."],
  ["04", "Take it home", "Celebrate your very own creation."],
];

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    workshop: "Medium Frame",
    date: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="website">
      <div className="announcement">
        A little creativity goes a long way ♡
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">🐰</span>
          <span>
            <strong>Rugs Bunny</strong>
            <small>THE TUFTING STUDIO</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#workshops">Workshops</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Book a Workshop ↗
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              HANDMADE · DIY · CREATIVE EXPERIENCE
            </span>

            <h1>
              Tuft Your
              <br />
              <span>Own Rug!</span>
              <span className="heart">♡</span>
            </h1>

            <p>
              Your imagination, a little yarn and lots of fun.
              Create a fluffy, one-of-a-kind rug at
              Rugs Bunny – The Tufting Studio.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-button">
                Book Your Workshop ↗
              </a>

              <a href="#about" className="secondary-button">
                Explore Our Studio
              </a>
            </div>

            <div className="hero-note">
              ♡ YOUR IDEAS DESERVE TO BE FLUFFY
            </div>
          </div>

          <div className="hero-image hero-video">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={studioPhoto}
            >
              <source src={tuftingVideo} type="video/mp4" />
              Your browser does not support video.
            </video>

            <div className="floating-note">
              <span>✿</span>
              Made by you.
              <br />
              Loved forever.
            </div>

            <div className="image-caption">
              YOUR CREATIVITY, OUR LITTLE STUDIO
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="benefits">
          <div>
            <span>🧶</span>
            <h3>Creative Freedom</h3>
            <p>Your design, your way</p>
          </div>

          <div>
            <span>♡</span>
            <h3>Beginner Friendly</h3>
            <p>Learn as you create</p>
          </div>

          <div>
            <span>✿</span>
            <h3>Expert Guidance</h3>
            <p>We'll guide your journey</p>
          </div>

          <div>
            <span>🎀</span>
            <h3>Take It Home</h3>
            <p>Your own handmade rug</p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <div className="about-image">
            <img
              src={studioPhoto}
              alt="Rugs Bunny studio branding"
            />
          </div>

          <div className="about-content">
            <span className="eyebrow">A LITTLE ABOUT US</span>

            <h2>
              Welcome to <span>Rugs Bunny!</span>
            </h2>

            <p>
              A creative space where yarn, imagination and
              happiness come together. At Rugs Bunny, you
              get to experience the joy of making your very
              own tufted creation.
            </p>

            <p>
              Choose your colours, explore your ideas and
              enjoy the process of turning a blank canvas
              into something uniquely yours.
            </p>

            <a href="#workshops" className="primary-button">
              Explore Workshops ↗
            </a>
          </div>
        </section>

        {/* YARN */}
        <section className="yarn-section section">
          <div className="yarn-image">
            <img
              src={yarnPhoto}
              alt="Colourful yarn at Rugs Bunny"
            />
          </div>

          <div className="yarn-content">
            <span className="eyebrow">COLOURS WITHOUT LIMITS</span>

            <h2>
              Pick your palette. <span>Dream big.</span>
            </h2>

            <p>
              From playful pinks to beautiful blues,
              explore a world of colours and bring
              your rug idea to life.
            </p>
          </div>
        </section>

        {/* WORKSHOPS */}
        <section className="workshops section" id="workshops">
          <div className="section-heading">
            <span className="eyebrow">LET'S GET CREATIVE</span>
            <h2>
              Pick Your <span>Canvas</span>
            </h2>
            <p>Big ideas start with a little frame.</p>
          </div>

          <div className="workshop-grid">
            {workshops.map((item) => (
              <article className="workshop-card" key={item.name}>
                <div className="workshop-image">
                  <img src={item.image} alt={item.name} />
                  <span>{item.tag}</span>
                </div>

                <div className="workshop-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>Enquire for pricing</strong>
                  <a href="#contact">Enquire Now ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="process section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">EASY AS 1, 2, 3, 4</span>
            <h2>
              How It <span>Works!</span>
            </h2>
            <p>From a little idea to a fluffy reality.</p>
          </div>

          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <div className="step-card" key={number}>
                <div className="step-number">{number}</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery section" id="gallery">
          <div className="section-heading">
            <span className="eyebrow">MADE WITH LOVE</span>
            <h2>
              Our Little <span>Tufting World ♡</span>
            </h2>
            <p>Real people, real creations, endless creativity.</p>
          </div>

          <div className="gallery-grid">
            <img src={workshopOne} alt="Rugs Bunny workshop" />
            <img src={workshopTwo} alt="Customer rug creation" />
            <img src={yarnPhoto} alt="Colourful yarn collection" />

            <video autoPlay muted loop playsInline>
              <source src={creationsVideo} type="video/mp4" />
            </video>

            <video autoPlay muted loop playsInline>
              <source src={workshopVideo} type="video/mp4" />
            </video>
          </div>
        </section>

        {/* ENQUIRY FORM */}
        <section className="booking-section section" id="contact">
          <div className="booking-intro">
            <span className="eyebrow">YOUR NEXT CREATIVE DATE</span>

            <h2>
              Ready to make
              <br />
              something <span>fluffy?</span>
            </h2>

            <p>
              Come with an idea. Leave with a rug!
              Tell us a little about your dream tufting experience.
            </p>

            <div className="contact-note">
              <span>♡</span>
              Let's create something beautiful together.
            </div>

            <a
              href="https://www.instagram.com/rugsbunnystudio/"
              target="_blank"
              rel="noreferrer"
              className="secondary-button instagram-button"
            >
              Visit us on Instagram ↗
            </a>
          </div>

          <div className="booking-form-card">
            <div className="form-heading">
              <span className="eyebrow">LET'S PLAN YOUR WORKSHOP</span>
              <h3>Send an enquiry ♡</h3>
              <p>Fill in your details and workshop preferences.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Your name *
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Email address *
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Phone number *
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your contact number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9+\-\s()]{7,20}"
                    required
                  />
                </label>

                <label>
                  Workshop preference *
                  <select
                    name="workshop"
                    value={formData.workshop}
                    onChange={handleChange}
                    required
                  >
                    <option>Small Frame</option>
                    <option>Medium Frame</option>
                    <option>Large Frame</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>

              <label>
                Preferred date
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                />
              </label>

              <label>
                Tell us about your idea
                <textarea
                  name="message"
                  rows="4"
                  placeholder="What would you love to create?"
                  value={formData.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="primary-button submit-button">
                Submit Enquiry ↗
              </button>

              {submitted && (
                <div className="form-success" role="status">
                  <strong>Thank you for your interest! ♡</strong>
                  <p>
                    Your details have been entered in this demo.
                    This form is not connected to the studio yet,
                    so your enquiry has not been sent.
                  </p>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <span className="footer-bunny">🐰</span>
            <span>
              <strong>Rugs Bunny</strong>
              <small>THE TUFTING STUDIO</small>
            </span>
          </a>

          <p>Made with love, yarn and a little bit of magic.</p>

          <a
           href="https://www.instagram.com/rugsbunnystudio/?hl=en"
            target="_blank"
            rel="noreferrer"
            className="footer-instagram"
          >
            Instagram ↗
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Rugs Bunny. All rights reserved.</span>

          <span className="developer-credit">
            Designed & developed with ♡ by
            <strong> Maanav Singh</strong>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
