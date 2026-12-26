import React from 'react';
import agentes from '@/assets/projects/agentes.webp';
import areas from '@/assets/projects/areas.webp';
import ead from '@/assets/projects/ead.webp';
import eadRelatorio from '@/assets/projects/ead-relatorio.webp';
import easycommLogo from '@/assets/projects/easycomm-logo.svg';
import modaup from '@/assets/projects/modaup.webp';
import whatfy from '@/assets/projects/whatfy.webp';

/* Telas dos próprios sistemas, com dados de exemplo. */
const captures = {
  ead: { image: ead, alt: 'Plataforma de ensino da Inteleduc: turmas e matérias do professor' },
  eadRelatorio: { image: eadRelatorio, alt: 'Plataforma de ensino da Inteleduc: relatórios gerados por IA' },
  whatfy: { image: whatfy, alt: 'Página inicial do Whatfy' },
  pdv: { image: modaup, alt: 'Tela de entrada do Moda Up, da Alterdata' },
  agentes: { image: agentes, alt: 'Editor visual de fluxos: triagem, atendimento e validador em sequência' },
  areas: { image: areas, alt: 'Escolha da área de trabalho na plataforma de agentes' },
};

export type ShotName = keyof typeof captures | 'easycomm';

const ProjectShot: React.FC<{ name: ShotName; eager?: boolean }> = ({ name, eager }) => {
  if (name === 'easycomm') {
    return (
      <div className="shot shot-easycomm">
        <img src={easycommLogo.src} width={209} height={57} alt="Logo do Easycomm" />
      </div>
    );
  }

  const { image, alt } = captures[name];
  return <img className="shot" src={image.src} width={image.width} height={image.height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
};

export default ProjectShot;
