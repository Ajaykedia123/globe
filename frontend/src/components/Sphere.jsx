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
    let currentX = 0;

    const animate = () => {
      if (!isInside) {
        currentY += 0.15;
        currentX = Math.sin(currentY * 0.01) * 10;
        setRotation({ x: currentX, y: currentY });
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isInside]);

  const createSphereItems = () => {
    const items = [];
    const radius = isInside ? 400 : 300;
    const total = mockProjects.length;

    // Using Fibonacci sphere algorithm for better distribution
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angleIncrement = Math.PI * 2 * goldenRatio;

    for (let i = 0; i < total; i++) {
      const t = i / total;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = angleIncrement * i;

      const x = radius * Math.sin(inclination) * Math.cos(azimuth);
      const y = radius * Math.sin(inclination) * Math.sin(azimuth);
      const z = radius * Math.cos(inclination);

      // Calculate rotation for the item to face outward
      const rotateY = (Math.atan2(x, z) * 180) / Math.PI;
      const rotateX = (Math.asin(y / radius) * 180) / Math.PI;

      items.push(
        <div
          key={i}
          className="sphere-item"
          style={{
            transform: `translate3d(0, 0, 0) rotateY(${rotateY}deg) rotateX(${-rotateX}deg) translateZ(${radius}px)`,
          }}
          onClick={() => handleItemClick(mockProjects[i])}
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

  const handleItemClick = (project) => {
    setSelectedProject(project);
    setIsInside(true);
  };

  const handleSphereClick = () => {
    if (!isInside) {
      setIsInside(true);
    }
  };

  const handleExitClick = (e) => {
    e.stopPropagation();
    setIsInside(false);
    setSelectedProject(null);
  };

  return (
    <div className="sphere-container">
      <div
        className={`sphere-wrapper ${isInside ? 'inside' : ''}`}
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
      </div>
      
      {isInside && (
        <button className="exit-button" onClick={handleExitClick}>
          ← Back
        </button>
      )}

      {selectedProject && isInside && (
        <div className="project-info">
          <h3>{selectedProject.title}</h3>
        </div>
      )}
    </div>
  );
};

export default Sphere;
