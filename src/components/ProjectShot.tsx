import React from 'react';
import PdvArt from '@/components/PdvArt';
import agentes from '@/assets/projects/agentes.webp';
import areas from '@/assets/projects/areas.webp';
import clipstudio from '@/assets/projects/clipstudio.webp';
import ead from '@/assets/projects/ead.webp';
import eadRelatorio from '@/assets/projects/ead-relatorio.webp';
import easycommLogo from '@/assets/projects/easycomm-logo.svg';
import whatfy from '@/assets/projects/whatfy.webp';

/* Capturas dos próprios sistemas, com dados de exemplo. */
const captures = {
  ead: { image: ead, alt: 'Plataforma de ensino da Inteleduc: turmas e matérias do professor' },
  eadRelatorio: { image: eadRelatorio, alt: 'Plataforma de ensino da Inteleduc: relatórios gerados por IA' },
  whatfy: { image: whatfy, alt: 'Página inicial do Whatfy' },
  clipstudio: { image: clipstudio, alt: 'Quadro de um vídeo gerado pelo ClipStudio' },
  agentes: { image: agentes, alt: 'Editor visual de fluxos: triagem, atendimento e validador em sequência' },
  areas: { image: areas, alt: 'Escolha da área de trabalho na plataforma de agentes' },
};

export type ShotName = keyof typeof captures | 'easycomm' | 'pdv';

const ProjectShot: React.FC<{ name: ShotName; eager?: boolean }> = ({ name, eager }) => {
  if (name === 'pdv') return <PdvArt />;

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
