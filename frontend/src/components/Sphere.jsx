import React, { useEffect, useRef, useState } from 'react';
import '../styles/Sphere.css';
import { mockProjects } from '../data/mock';

const Sphere = () => {
  const sphereRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animationId;
    let currentY = 0;

    const animate = () => {
      currentY += 0.2;
      setRotation({ x: -10, y: currentY });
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
    const radius = 280;
    const total = mockProjects.length;

    for (let i = 0; i < total; i++) {
      const phi = Math.acos(-1 + (2 * i) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      items.push(
        <div
          key={i}
          className="sphere-item"
          style={{
            transform: `translate3d(${x}px, ${y}px, ${z}px)`,
          }}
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

  return (
    <div className="sphere-container">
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
  );
};

export default Sphere;
