import "./HeroSection.css";
import oneImage from './one.png';


export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* LEFT TEXT SECTION */}
        <div className="hero-left">
          <h1>Awesome App<br />App Landing Template</h1>
          <p>
            An awesome landing page template to showcase your app features,
            screenshots, pricing, user testimonials and download links.
          </p>
          <ul>
            <li>✨ Amazing Design to Present Your App</li>
            <li>⚙️ Fully Responsive and Powered by Bootstrap & PaperKit</li>
            <li>🚀 Very Easy to Customize and Setup</li>
          </ul>
          <a href="#start" className="start-button">START EXPLORING</a>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="hero-right">
          <img src={oneImage}alt="App on phone"/>
        </div>
      </div>
    </section>
  );
}

