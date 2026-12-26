import React from 'react';
import sprite from '@/assets/tech.svg';
import { techIcons } from '@/content/site';

export const TechLogo: React.FC<{ name: string }> = ({ name }) => {
  const icon = techIcons[name];
  if (!icon) return null;
  return (
    <svg className="tech-logo" width="18" height="18" aria-hidden="true">
      <use href={`${sprite.src}#${icon}`} />
    </svg>
  );
};

export const BadgeList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="badges" aria-label="Tecnologias">
    {items.map((item) => (
      <li key={item} className="badge">
        <TechLogo name={item} />
        {item}
      </li>
    ))}
  </ul>
);
