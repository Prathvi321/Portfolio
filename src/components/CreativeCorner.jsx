import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../creative-corner.css';
import { mountCreativeCorner, portfolioVideos } from '../creative-corner.js';

const CreativeCorner = () => {
  const hostRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!hostRef.current) return;
    return mountCreativeCorner(hostRef.current, {
      videos: portfolioVideos,
      onGalleryClick: () => navigate('/gallery'),
    });
  }, [navigate]);

  return <section id="creative-corner" ref={hostRef} />;
};

export default CreativeCorner;
