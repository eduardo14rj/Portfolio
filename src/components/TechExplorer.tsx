import React, { useState } from 'react';
import { TechLogo } from '@/components/TechBadge';
import { projects, studies, technologies } from '@/content/site';

type Use = { href: string; title: string; when: string };

const uses = new Map<string, Use[]>();
const addUse = (tech: string, use: Use) => uses.set(tech, [...(uses.get(tech) ?? []), use]);

projects.forEach(({ id, title, start, end, stack }) =>
  stack.forEach((tech) => addUse(tech, { href: `#${id}`, title, when: end ? `${start} a ${end}` : start })),
);
studies.forEach(({ name, href, stack }) => stack.forEach((tech) => addUse(tech, { href, title: name, when: 'Estudo' })));

const TechExplorer: React.FC = () => {
  const [selected, setSelected] = useState('React');
  const found = uses.get(selected) ?? [];

  return (
    <div className="explorer">
      <div className="explorer-groups">
        {technologies.map((group) => (
          <div key={group.area} className="explorer-group">
            <h3>{group.area}</h3>
            <ul className="badges">
              {group.items.map((item) => (
                <li key={item}>
                  {uses.has(item) ? (
                    <button type="button" className="badge badge-button" aria-pressed={item === selected} onClick={() => setSelected(item)}>
                      <TechLogo name={item} />
                      {item}
                    </button>
                  ) : (
                    <span className="badge">
                      <TechLogo name={item} />
                      {item}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="explorer-result" aria-live="polite">
        <p>Onde usei</p>
        <h3>
          <TechLogo name={selected} />
          {selected}
        </h3>
        <ul>
          {found.map((use) => (
            <li key={use.title}>
              <a href={use.href}>
                {use.title}
                <span>{use.when}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TechExplorer;
