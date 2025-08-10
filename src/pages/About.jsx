export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2>Tentang Saya</h2>
              <div className="section-divider"></div>
            </div>
            
            <p> Mahasiswa dari Universitas Muhammadiyah Bandung dengan konsentrasi
 jurusan Teknik Informatika. Berpengalaman Pengabdian di UMKM daerah.
 Memiliki minat besar di bidang Developer Enginer serta mampu membuat
 web sederhana statis maupun dinamis.</p>
            
            
            <div className="skills">
              <h3>Keahlian Teknis</h3>
              <div className="skills-grid">
                <div className="skill-category">
                  <h4>Front-end</h4>
                  <ul>
                    <li>HTML5, CSS3, JavaScript (ES6+)</li>
                    <li>React.js</li>
                  </ul>
                </div>
                
                <div className="skill-category">
                  <h4>Back-end</h4>
                  <ul>
                    <li>Node.js, Express</li>
                    <li>RESTful APIs</li>
                    <li>Authentication & Security</li>
                  </ul>
                </div>
                
                <div className="skill-category">
                  <h4>Alat & Lainnya</h4>
                  <ul>
                    <li>Git & GitHub</li>
                    <li>Windsurf</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <a href="#contact" className="btn btn-primary">Hubungi Saya</a>
          </div>
          
          <div className="about-image">
            <div className="image-container">
              <div className="image-border"></div>
              <img 
                src="https://avatars.githubusercontent.com/u/111116263?s=400&v=4" 
                alt="Hilman"
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        
        .section-header {
          margin-bottom: 2rem;
        }
        
        .section-divider {
          width: 60px;
          height: 4px;
          background: var(--primary);
          margin: 1rem 0;
          border-radius: 2px;
        }
        
        .about-text p {
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
          line-height: 1.8;
        }
        
        .skills {
          margin: 2.5rem 0;
        }
        
        .skills h3 {
          font-size: 1.5rem;
          margin-bottom: 1.25rem;
          color: #fff;
        }
        
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        
        .skill-category h4 {
          color: var(--primary);
          font-size: 1.1rem;
          margin-bottom: 0.75rem;
        }
        
        .skill-category ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .skill-category li {
          margin-bottom: 0.5rem;
          color: var(--muted);
          font-size: 0.95rem;
          position: relative;
          padding-left: 1.25rem;
        }
        
        .skill-category li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--primary);
          font-size: 0.9rem;
          line-height: 1.5;
        }
        
        .btn-primary {
          display: inline-block;
          padding: 0.75rem 1.75rem;
          background: var(--primary);
          color: white;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        
        .btn-primary:hover {
          background: transparent;
          border-color: var(--primary);
          color: var(--primary);
        }
        
        .about-image {
          position: relative;
        }
        
        .image-container {
          position: relative;
          max-width: 350px;
          margin: 0 auto;
        }
        
        .profile-image {
          width: 100%;
          height: auto;
          border-radius: 8px;
          position: relative;
          z-index: 1;
          filter: grayscale(20%) contrast(1.1);
          transition: all 0.3s ease;
        }
        
        .image-border {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid var(--primary);
          border-radius: 8px;
          top: 15px;
          left: 15px;
          z-index: 0;
          transition: all 0.3s ease;
        }
        
        .about-image:hover .profile-image {
          filter: grayscale(0%) contrast(1);
        }
        
        .about-image:hover .image-border {
          top: 10px;
          left: 10px;
        }
        
        @media (max-width: 992px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          
          .about-text {
            order: 2;
          }
          
          .about-image {
            order: 1;
            max-width: 400px;
            margin: 0 auto;
          }
          
          .skills-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        @media (max-width: 576px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
          
          .about-text p {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  )
}
