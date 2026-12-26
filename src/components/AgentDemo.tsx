import React, { useRef, useState } from 'react';
import { scenarios } from '@/content/site';

const AgentDemo: React.FC = () => {
  const [active, setActive] = useState(0);
  // Troca pelo teclado é instantânea; só o ponteiro anima.
  const [instant, setInstant] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, viaKeyboard: boolean) => {
    setInstant(viaKeyboard);
    setActive(index);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = scenarios.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, true);
    tabs.current[next]?.focus();
  };

  const share = 100 / scenarios.length;
  const clipPath = `inset(0 ${100 - share * (active + 1)}% 0 ${share * active}% round 8px)`;

  return (
    <div className="demo" role="group" aria-labelledby="demo-title" data-instant={instant || undefined}>
      <h4 id="demo-title">Veja como um agente chega à resposta</h4>
      <p className="demo-note">Escolha uma pergunta. Exemplo ilustrativo, com dados fictícios.</p>

      <div className="tabs">
        <div className="tabs-row" role="tablist" aria-labelledby="demo-title" onKeyDown={onKeyDown}>
          {scenarios.map((scenario, index) => (
            <button
              key={scenario.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${scenario.id}`}
              aria-controls={`painel-${scenario.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              // detail é 0 quando o clique vem do teclado
              onClick={(event) => select(index, event.detail === 0)}
            >
              {scenario.tab}
            </button>
          ))}
        </div>
        {/* Cópia já no estado ativo, recortada na aba atual: fundo e texto mudam de cor juntos. */}
        <div className="tabs-row tabs-active" aria-hidden="true" style={{ clipPath }}>
          {scenarios.map((scenario) => (
            <span key={scenario.id}>{scenario.tab}</span>
          ))}
        </div>
      </div>

      {/* Os painéis dividem a mesma célula, então a altura não muda ao trocar. */}
      <div className="panels">
        {scenarios.map((scenario, index) => (
          <div
            key={scenario.id}
            className="panel"
            role="tabpanel"
            id={`painel-${scenario.id}`}
            aria-labelledby={`tab-${scenario.id}`}
            data-active={index === active || undefined}
          >
            <p className="bubble bubble-in">{scenario.question}</p>
            <ol className="trace">
              {scenario.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </li>
              ))}
            </ol>
            <div className="bubble bubble-out">
              <p>{scenario.answer}</p>
              {scenario.source && <p className="bubble-source">Fonte: {scenario.source}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentDemo;
