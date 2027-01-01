import React, { useState, useEffect } from 'react';
import '../hero.css';

const Home = ({ navigateTo }) => {
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const taglines = React.useMemo(() => [
    "Python Developer", "Web Innovator", "DevOps Enthusiast", "AI Explorer", "Game Creator", "3D Artist", "Strategic Trader", "Polymath"
  ], []);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullText = taglines[currentTaglineIndex];
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(75);
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && currentText === fullText) {
        setTypingSpeed(1500);
        setIsDeleting(true);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentTaglineIndex((prev) => (prev + 1) % taglines.length);
        setTypingSpeed(200);
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, typingSpeed, currentTaglineIndex, taglines]);

  return (
    <section id="home" className="pst-hero" data-portrait="left" aria-labelledby="pst-name">
      <div className="pst-fit">
        <div className="pst-composition">
          <header className="pst-nameplate">
            <h1 id="pst-name">Prathvi Singh Thakur</h1>
            <p className="pst-role">
              <span className="typewriter-text">{currentText}</span>
              <span className="blinking-cursor" aria-hidden="true">_</span>
            </p>
          </header>
          <div className="pst-hold">
            <img
              className="pst-photo pst-body"
              src="/assets/profile/about-me.webp"
              alt="Prathvi Singh Thakur"
              width="459"
              height="544"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="pst-panel">
              <p className="pst-lead">
                Crafting innovative solutions across diverse domains, from code to canvas.
              </p>
              <div className="pst-bio">
                <p>
                  As a B.Tech (Information Technology) graduate from <strong>RGPV Bhopal</strong>,
                  complemented by a DCA from <strong>Makhanlal Chaturvedi University</strong>,
                  and a foundational education from <strong>Kendriya Vidyalaya Sagar</strong>,
                  my journey has been defined by a relentless pursuit of knowledge.
                </p>
                <p>
                  My core technical interests span across <strong>Python with deep DSA expertise</strong>,
                  robust <strong>Web Development</strong>, efficient <strong>DevOps</strong>,
                  cutting-edge <strong>AI/ML</strong>, and immersive <strong>Game Development</strong>.
                </p>
                <p>
                  My technical acumen is further amplified by strong <strong>communication skills</strong>{' '}
                  and proven <strong>leadership abilities</strong>.
                </p>
              </div>
              <nav className="pst-actions" aria-label="Portfolio links">
                <button type="button" onClick={() => navigateTo('technical-prowess')}>
                  Explore My Work
                </button>
                <button type="button" onClick={() => navigateTo('contact')}>
                  Get in Touch
                </button>
              </nav>
            </div>
            <img
              className="pst-photo pst-fingers"
              src="/assets/profile/about-me.webp"
              alt=""
              aria-hidden="true"
              width="459"
              height="544"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
