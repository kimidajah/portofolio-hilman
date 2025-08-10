import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Coming soon',
    desc: 'Coming soon',
    tags: ['Coming soon'],
    image: 'https://img.freepik.com/free-vector/red-grunge-style-coming-soon-design_1017-26691.jpg?w=2000',
    link: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section" style={{ padding: '4rem 0' }}>
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2>Proyek Terbaru</h2>
          <p className="section-subtitle" style={{ color: 'var(--muted)', maxWidth: '700px', margin: '0 auto' }}>
            Beberapa proyek yang telah saya kerjakan, menampilkan berbagai teknologi dan keterampilan yang saya miliki.
          </p>
        </div>

        <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-overlay">
                  <Link to={project.link} className="project-button">
                    Lihat Detail
                  </Link>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .project-card {
          background: var(--card);
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .project-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.05);
        }

        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-card:hover .project-overlay {
          opacity: 1;
        }

        .project-button {
          padding: 0.75rem 1.5rem;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 500;
          background: var(--primary);
          color: white;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .project-button:hover {
          background: transparent;
          border-color: var(--primary);
          color: var(--primary);
        }

        .project-content {
          padding: 1.5rem;
        }

        .project-content h3 {
          margin: 0 0 0.75rem;
          font-size: 1.25rem;
          color: #fff;
        }

        .project-content p {
          margin-bottom: 1rem;
          font-size: 0.95rem;
          color: var(--muted);
          line-height: 1.6;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .project-tag {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          font-size: 0.75rem;
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .section-header {
            margin-bottom: 2rem;
          }

          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
