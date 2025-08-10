export default function Home() {
  return (
    <section className="section home">
      <div className="container">
        <div className="home-content">
          <h1>Halo, saya Hilman <span className="wave">👋</span></h1>
          <p className="intro-text">
            Selamat datang di portofolio saya. Saya seorang pengembang yang antusias dalam menciptakan solusi digital yang kreatif dan fungsional.
          </p>
          
          <div className="social-links">
            <a 
              href="https://github.com/kimidajah" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <i className="fab fa-github"></i> GitHub
            </a>
            <a 
              href="https://drive.google.com/file/d/1C5GrEC7wg1z1xVq4NW9FqdLQqGKkECw9/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <i className="fas fa-file-alt"></i> Portofolio
            </a>
          </div>
          
          <div className="cta-buttons">
            <a href="projects" className="btn btn-primary">Lihat Proyek Saya</a>
            <a href="contact" className="btn btn-outline">Hubungi Saya</a>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .home {
          display: flex;
          align-items: center;
          min-height: calc(100vh - 70px);
          padding: 80px 0;
          background-color: var(--bg-secondary);
        }
        
        .home-content {
          max-width: 800px;
          text-align: center;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        h1 {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        
        .wave {
          animation: wave 2s infinite;
          display: inline-block;
          transform-origin: 70% 70%;
        }
        
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        
        .intro-text {
          font-size: 1.25rem;
          margin: 0 auto 2.5rem;
          max-width: 600px;
          line-height: 1.7;
          color: var(--text-secondary);
        }
        
        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }
        
        .social-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          padding: 0.5rem 1rem;
          border-radius: 6px;
        }
        
        .social-link:hover {
          background-color: rgba(var(--primary-rgb), 0.1);
          transform: translateY(-2px);
        }
        
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 1.2rem;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        
        .btn {
          padding: 0.8rem 1.8rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          cursor: pointer;
          border: 2px solid transparent;
          font-size: 1rem;
        }
        
        .btn-primary {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 14px rgba(var(--primary-rgb), 0.3);
        }
        
        .btn-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(var(--primary-rgb), 0.4);
        }
        
        .btn-outline {
          background: transparent;
          border: 2px solid var(--primary);
          color: var(--primary);
        }
        
        .btn-outline:hover {
          background: rgba(var(--primary-rgb), 0.1);
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          h1 {
            font-size: 2.2rem;
          }
          
          .intro-text {
            font-size: 1.1rem;
          }
          
          .cta-buttons {
            flex-direction: column;
            gap: 1rem;
          }
          
          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
