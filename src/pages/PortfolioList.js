import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPortfolios } from "../api";
import Layout from "../components/Layout";

function PortfolioList() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const data = await getPortfolios();
      setPortfolios(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setPortfolios([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <section className="hero-section text-center">
        <div className="container position-relative">
          <span className="hero-eyebrow">Fullstack Developer</span>
          <h1 className="hero-title">
            Membangun solusi digital
            <br />
            yang rapi dan berdampak.
          </h1>
          <p className="hero-lead">
            Halo, saya Rifhandi. Saya membantu mewujudkan produk web yang modern,
            cepat, dan mudah dikembangkan — dari tampilan hingga sistem di baliknya.
          </p>
          <div className="hero-actions d-flex justify-content-center gap-3 flex-wrap">
            <a className="btn btn-hero-primary" href="#portfolio">
              Lihat Portfolio
            </a>
            <Link className="btn btn-hero-outline" to="/tentang">
              Tentang Saya
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block" id="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-label">Karya Pilihan</span>
            <h2 className="section-title">Portfolio</h2>
            <p className="section-subtitle">
              Beberapa project yang pernah saya kerjakan dengan berbagai teknologi.
            </p>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 mb-0">Memuat portfolio...</p>
            </div>
          ) : portfolios.length === 0 ? (
            <div className="empty-state">
              <h3>Belum ada portfolio</h3>
              <p className="mb-0">Portfolio akan segera ditampilkan di sini.</p>
            </div>
          ) : (
            <div className="row g-4">
              {portfolios.map((item) => (
                <div className="col-md-6 col-lg-4" key={item.id}>
                  <div className="card portfolio-card h-100">
                    <div className="card-img-wrap">
                      <img
                        src={item.image || "/image/project-placeholder.svg"}
                        alt={item.title}
                        className="portfolio-avatar"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/image/project-placeholder.svg";
                        }}
                      />
                    </div>
                    <div className="card-body text-center d-flex flex-column">
                      <h5 className="card-title">{item.title}</h5>
                      <p className="card-text">{item.description}</p>
                      <div className="mb-4">
                        {item.tech_stack?.map((tech, index) => (
                          <span key={index} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto">
                        <Link to={`/portfolio/${item.id}`} className="btn btn-outline-accent">
                          Lihat Detail
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default PortfolioList;
