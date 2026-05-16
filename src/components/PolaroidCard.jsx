import { useEffect, useRef } from 'react';
import { PROFILE_IMAGE } from '../constants/assets';

export default function PolaroidCard() {
  const snowContainerRef = useRef(null);

  useEffect(() => {
    const polaroid = snowContainerRef.current?.closest('.image-card');
    const snowContainer = snowContainerRef.current;
    if (!polaroid || !snowContainer) return undefined;

    const onEnter = () => {
      for (let i = 0; i < 15; i += 1) {
        setTimeout(() => {
          const snow = document.createElement('div');
          snow.style.position = 'absolute';
          snow.style.top = '-10px';
          snow.style.left = `${Math.random() * 100}%`;
          snow.style.color = 'white';
          snow.textContent = '❄';
          snow.style.transition = 'transform 2s linear, opacity 2s';
          snowContainer.appendChild(snow);
          requestAnimationFrame(() => {
            snow.style.transform = 'translateY(320px)';
            snow.style.opacity = '0';
          });
          setTimeout(() => snow.remove(), 2000);
        }, i * 150);
      }
    };

    polaroid.addEventListener('mouseenter', onEnter);
    return () => polaroid.removeEventListener('mouseenter', onEnter);
  }, []);

  return (
    <div className="polaroid-wrapper">
      <div className="image-card">
        <div ref={snowContainerRef} className="snow-container" />
        <img
          src={PROFILE_IMAGE}
          alt="Justin Seh G-Ern"
          className="profile-img"
          width={260}
          height={320}
          loading="lazy"
        />
        <div className="caption">Warwick, UK</div>
      </div>
    </div>
  );
}
