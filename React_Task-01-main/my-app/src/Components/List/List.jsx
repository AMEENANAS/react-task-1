import "./List.css"

export default function List() {
  return (
    <nav className="header">
      <div className="container">
        <div className="logo">
          <img
            src="https://icon-library.com/images/navbar-icon/navbar-icon-7.jpg"
            alt="logo"
          />
          <span>AWESOME APP</span>
        </div>
        <div className="nav-links">
          <a href="#Home">HOME</a>
          <a href="#Features">FEATURES</a>
          <a href="#Pricing">PRICING</a>
          <a href="#Download" className="download-btn">
            DOWNLOAD NOW
          </a>
        </div>
      </div>
    </nav>
  );
}
