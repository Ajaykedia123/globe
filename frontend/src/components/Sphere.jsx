import React, { useEffect, useRef, useState } from 'react';
import '../styles/Sphere.css';
import { mockProjects } from '../data/mock';

const Sphere = () => {
  const sphereRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [manualRotation, setManualRotation] = useState({ x: 0, y: 0 });
  const lastInteractionTime = useRef(Date.now());

  useEffect(() => {
    let animationId;
    let currentY = 0;

    const animate = () => {
      const now = Date.now();
      const timeSinceInteraction = now - lastInteractionTime.current;
      
      if (!isDragging && timeSinceInteraction > 100) {
        if (isInside) {
          // Reverse rotation when inside (right to left)
          currentY -= 0.2;
          setRotation({ x: manualRotation.x, y: currentY + manualRotation.y });
        } else {
          // Normal rotation outside (left to right)
          currentY += 0.2;
          setRotation({ x: -15, y: currentY });
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isInside, isDragging, manualRotation]);

  const handleMouseDown = (e) => {
    if (isInside) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX,
        y: e.clientY,
      });
      lastInteractionTime.current = Date.now();
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && isInside) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;

      setManualRotation(prev => ({
        x: prev.x + deltaY * 0.3,
        y: prev.y + deltaX * 0.3,
      }));

      setDragStart({
        x: e.clientX,
        y: e.clientY,
      });

      lastInteractionTime.current = Date.now();
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isInside) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isInside, isDragging, dragStart]);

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
      setManualRotation({ x: -15, y: 0 });
    }
  };

  const handleOverlayClick = () => {
    setIsInside(false);
    setSelectedProject(null);
    setManualRotation({ x: 0, y: 0 });
  };

  return (
    <>
      <div 
        className={`sphere-container ${isInside ? 'inside-view' : ''}`}
        onClick={handleSphereClick}
        onMouseDown={handleMouseDown}
        style={{ cursor: isInside ? (isDragging ? 'grabbing' : 'grab') : 'pointer' }}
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
          <div className="join-button-inside" onClick={(e) => e.stopPropagation()}>
            Join
          </div>
        )}
      </div>

      {isInside && (
        <div className="overlay-bg" onClick={handleOverlayClick}>
          <div className="overlay-text">
            {isDragging ? 'Drag to rotate' : 'Click anywhere to exit'}
          </div>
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
