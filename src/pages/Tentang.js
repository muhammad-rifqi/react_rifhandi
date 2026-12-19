import Layout from "../components/Layout";

const services = [
  "Website Company Profile",
  "Sistem Management & Dashboard Admin",
  "REST API & Microservices",
  "Aplikasi ERP & CRM",
  "Integrasi Laravel, React, dan Node.js",
  "Docker & Kubernetes Deployment",
  "Redis, RabbitMQ, & Queue System",
  "Authentication JWT & Passkey",
  "Optimasi Backend & Database",
];

function Tentang() {
  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Perkenalan</span>
          <h1>Tentang Saya</h1>
          <p>Sedikit cerita tentang saya, keahlian, dan layanan yang bisa saya bantu.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="about-card">
                <p className="lead">
                  Saya adalah seorang Fullstack Developer yang berfokus pada pengembangan
                  aplikasi web modern, scalable, dan siap digunakan untuk kebutuhan bisnis
                  maupun enterprise.
                  <br />
                  <br />
                  Memiliki pengalaman dalam pengembangan backend menggunakan PHP, Node.js, Java,
                  dan MySQL, serta frontend modern dengan React dan berbagai teknologi JavaScript
                  lainnya.
                  <br />
                  <br />
                  Saya juga berpengalaman dalam membangun arsitektur aplikasi skala besar seperti
                  microservices, REST API, Redis caching, RabbitMQ message queue, Docker,
                  Kubernetes, hingga monitoring menggunakan OpenTelemetry.
                  <br />
                  <br />
                  Selain pengembangan aplikasi, saya terbiasa menangani deployment server,
                  integrasi database, DevOps, autentikasi modern seperti WebAuthn / Passkey, serta
                  optimasi performa backend dan database.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3">
            <div className="section-header text-center">
              <span className="section-label">Yang Saya Kerjakan</span>
              <h2 className="section-title">Layanan</h2>
              <p className="section-subtitle">
                Beberapa kebutuhan yang bisa saya bantu selesaikan.
              </p>
            </div>

            <div className="row g-3 g-md-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-4" key={service}>
                  <div className="service-card">
                    <span className="service-icon" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/>
                      </svg>
                    </span>
                    <p>{service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Tentang;
