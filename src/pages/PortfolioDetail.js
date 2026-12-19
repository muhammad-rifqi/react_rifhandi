import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPortfolioById } from "../api";
import Layout from "../components/Layout";

function PortfolioDetail() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const data = await getPortfolioById(id);
        setPortfolio(data || null);
      } catch (error) {
        console.error(error);
        setPortfolio(null);
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link to="/">Portfolio</Link>
            <span className="mx-2">/</span>
            <span>Detail</span>
          </div>
          <h1>Detail Project</h1>
          <p>Gambaran singkat tentang project yang pernah saya kerjakan.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {loading ? (
            <div className="loading-state">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 mb-0">Memuat detail project...</p>
            </div>
          ) : !portfolio ? (
            <div className="empty-state">
              <h3>Data tidak ditemukan</h3>
              <p className="mb-4">Project yang kamu cari tidak tersedia atau sudah dipindahkan.</p>
              <Link to="/" className="btn btn-outline-accent">
                Kembali ke Portfolio
              </Link>
            </div>
          ) : (
            <div className="detail-card">
              <div className="row g-0">
                <div className="col-lg-5">
                  <div className="detail-media">
                    <img
                      src={portfolio.image || "/image/project-placeholder.svg"}
                      alt={portfolio.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/image/project-placeholder.svg";
                      }}
                    />
                  </div>
                </div>
                <div className="col-lg-7">
                  <div className="detail-body">
                    <span className="section-label">Project</span>
                    <h2 className="detail-title">
                      {portfolio.project_url ? (
                        <a href={portfolio.project_url} rel="noreferrer" target="_blank">
                          {portfolio.title}
                        </a>
                      ) : (
                        portfolio.title
                      )}
                    </h2>
                    <p className="detail-desc">{portfolio.description}</p>

                    <div className="mb-4">
                      <span className="detail-label">Teknologi</span>
                      <div>
                        {portfolio.tech_stack?.length ? (
                          portfolio.tech_stack.map((tech, index) => (
                            <span key={index} className="tech-badge">
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </div>
                    </div>

                    <div className="d-flex gap-3 flex-wrap pt-2">
                      <Link to="/" className="btn btn-soft">
                        &larr; Kembali
                      </Link>
                      {portfolio.project_url && (
                        <a
                          href={portfolio.project_url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline-accent"
                        >
                          Kunjungi Project
                        </a>
                      )}
                      <a
                        href="https://wa.me/6281927067602"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa"
                      >
                        Diskusi via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default PortfolioDetail;
