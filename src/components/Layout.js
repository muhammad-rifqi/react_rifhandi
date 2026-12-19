import { Link, NavLink } from "react-router-dom";

const WA_LINK = "https://wa.me/6281927067602";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark site-navbar fixed-top">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <span className="brand-mark">R</span>
          <span>Rifhandi</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink
                end
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                to="/"
              >
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                to="/tentang"
              >
                Tentang
              </NavLink>
            </li>
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a className="btn btn-accent btn-sm px-3" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                Hubungi Saya
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-md-5 text-center text-md-start">
            <div className="d-flex align-items-center gap-2 justify-content-center justify-content-md-start mb-2">
              <span className="brand-mark brand-mark-sm">R</span>
              <h4 className="fw-bold mb-0 text-white">Rifhandi</h4>
            </div>
            <p className="footer-tagline mb-0">
              Fullstack Developer &middot; Backend &middot; Frontend &middot; Cloud
            </p>
          </div>
          <div className="col-md-7">
            <div className="d-flex justify-content-center justify-content-md-end gap-2 flex-wrap">
              <a href={WA_LINK} className="btn btn-outline-light btn-sm footer-btn" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href="https://github.com/muhammad-rifqi/" className="btn btn-outline-light btn-sm footer-btn" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://www.youtube.com/@muhammadrifqi9805" className="btn btn-outline-light btn-sm footer-btn" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
              <a href="https://www.linkedin.com/in/muhammad-rifqy-004b47107" className="btn btn-outline-light btn-sm footer-btn" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <p className="footer-copy mb-0 text-center">&copy; 2026 Rifhandi. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat WhatsApp"
      title="Chat di WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </a>
  );
}

function Layout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
      <FloatingWA />
    </div>
  );
}

export default Layout;
