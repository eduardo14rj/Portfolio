import React from 'react';
import ProjectShot from '@/components/ProjectShot';
import { BadgeList } from '@/components/TechBadge';
import { projects } from '@/content/site';

const Timeline: React.FC = () => (
  <ol className="timeline">
    {projects.map((project) => (
      <li key={project.id} id={project.id} className="project">
        <p className="project-year">
          <span>{project.start}</span>
          {project.end && <small>a {project.end}</small>}
        </p>
        <div className={project.shot ? 'project-copy' : 'project-copy project-copy-wide'}>
          {project.company && <p className="project-company">{project.company}</p>}
          <h3>{project.title}</h3>
          <p>{project.text}</p>
          <BadgeList items={project.stack} />
        </div>
        {project.shot && (
          <div className="project-shot">
            <ProjectShot name={project.shot} />
          </div>
        )}
      </li>
    ))}
  </ol>
);

export default Timeline;
