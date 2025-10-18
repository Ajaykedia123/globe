import React, { useEffect, useRef, useState } from 'react';
import '../styles/Sphere.css';
import { mockProjects } from '../data/mock';

const Sphere = () => {
  const sphereRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let animationId;
    let currentY = 0;

    const animate = () => {
      currentY += 0.2;
      setRotation({ x: -15, y: currentY });
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  const createSphereItems = () => {
    const items = [];
    const radius = 250;
    const total = mockProjects.length;

    // Using Fibonacci sphere algorithm for uniform distribution
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angleIncrement = Math.PI * 2 * goldenRatio;

    for (let i = 0; i < total; i++) {
      const t = i / total;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = angleIncrement * i;

      const x = radius * Math.sin(inclination) * Math.cos(azimuth);
      const y = radius * Math.sin(inclination) * Math.sin(azimuth);
      const z = radius * Math.cos(inclination);

      const rotateY = (Math.atan2(x, z) * 180) / Math.PI;
      const rotateX = (Math.asin(y / radius) * 180) / Math.PI;

      items.push(
        <div
          key={i}
          className="sphere-item"
          style={{
            transform: `translate3d(0, 0, 0) rotateY(${rotateY}deg) rotateX(${-rotateX}deg) translateZ(${radius}px)`,
          }}
          onClick={(e) => handleItemClick(e, mockProjects[i])}
        >
          <div className="sphere-item-inner">
            <img 
              src={mockProjects[i].image} 
              alt={mockProjects[i].title}
              className="sphere-image"
            />
          </div>
        </div>
      );
    }

    return items;
  };

  const handleItemClick = (e, project) => {
    if (isInside) {
      e.stopPropagation();
      setSelectedProject(project);
    }
  };

  const handleSphereClick = () => {
    if (!isInside) {
      setIsInside(true);
    }
  };

  const handleOverlayClick = () => {
    setIsInside(false);
    setSelectedProject(null);
  };

  return (
    <>
      <div 
        className={`sphere-container ${isInside ? 'inside-view' : ''}`}
        onClick={handleSphereClick}
      >
        <div
          ref={sphereRef}
          className="sphere"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {createSphereItems()}
        </div>
        
        {isInside && (
          <div className="join-button-inside">
            Join
          </div>
        )}
      </div>

      {isInside && (
        <div className="overlay-bg" onClick={handleOverlayClick}>
          <div className="overlay-text">Click anywhere to exit</div>
        </div>
      )}

      {selectedProject && isInside && (
        <div className="project-detail-card" onClick={(e) => e.stopPropagation()}>
          <button className="close-card" onClick={() => setSelectedProject(null)}>×</button>
          <img src={selectedProject.image} alt={selectedProject.title} />
          <h3>{selectedProject.title}</h3>
          <p>View project details</p>
        </div>
      )}
    </>
  );
};

export default Sphere;
