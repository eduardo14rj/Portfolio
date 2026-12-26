import React from 'react';
import Head from 'next/head';
import AgentDemo from '@/components/AgentDemo';
import ContactList from '@/components/ContactList';
import ProjectShot, { ShotName } from '@/components/ProjectShot';
import { BadgeList, TechLogo } from '@/components/TechBadge';
import TechExplorer from '@/components/TechExplorer';
import Timeline from '@/components/Timeline';
import portrait from '@/assets/eduardo.webp';
import avatar from '@/assets/eduardo-avatar.webp';
import icon from '@/assets/eduardo-96.png';
import { method, nav, site, studies } from '@/content/site';

const ogImage = `${site.url}og.png`;

// Mosaico da abertura: três colunas com as telas dos projetos.
const wall: ShotName[][] = [
  ['ead', 'whatfy', 'easycomm', 'areas', 'agentes'],
  ['areas', 'agentes', 'eadRelatorio', 'pdv', 'ead'],
  ['whatfy', 'easycomm', 'agentes', 'ead', 'clipstudio'],
];

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.fullName,
  url: site.url,
  jobTitle: 'Desenvolvedor full stack',
  address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressCountry: 'BR' },
  sameAs: [site.linkedin, site.github],
};

const Home: React.FC = () => {
  return (
    <>
      <Head>
        <title>{site.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={site.description} />
        <meta name="theme-color" content="#ffffff" />
        <link rel="canonical" href={site.url} />
        <link rel="icon" type="image/png" href={icon.src} />
        <link rel="apple-touch-icon" href={icon.src} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:url" content={site.url} />
        <meta property="og:title" content={site.title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </Head>

      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className="header">
        <div className="wrap header-row">
          <a className="brand" href="#topo">
            <img src={avatar.src} width={36} height={36} alt="" />
            {site.name}
          </a>
          <nav aria-label="Seções">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className={item.keepOnMobile ? undefined : 'wide-only'}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <div className="hero" id="topo">
          <div className="wall" aria-hidden="true">
            <div className="wall-plane">
              {wall.map((column, index) => (
                <div key={index} className="wall-column">
                  {column.map((name) => (
                    <div key={name} className="wall-tile">
                      <ProjectShot name={name} eager />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="wrap">
            <div className="hero-copy">
              <h1>Desenvolvo sistemas web e coloco IA para trabalhar dentro deles</h1>
              <p>
                Sou desenvolvedor full stack no Rio de Janeiro. Construo plataformas, APIs e integrações com Node.js,
                .NET, React e Angular.
              </p>
              <div className="actions">
                <a className="button button-primary" href="#projetos">
                  Ver projetos
                </a>
                <a className="button button-ghost" href="#contato">
                  Entrar em contato
                </a>
              </div>
              <p className="hero-status">Aberto a vagas, em trabalho remoto ou híbrido no Rio de Janeiro.</p>
            </div>
          </div>
        </div>

        <section className="section" id="projetos">
          <div className="wrap">
            <div className="section-head">
              <h2>Projetos em que trabalhei</h2>
              <p>Do primeiro ao mais recente. As telas são capturas dos sistemas, com dados de exemplo; a do PDV é uma ilustração.</p>
            </div>

            <Timeline />

            <div className="studies">
              <h3>Estudos com código aberto</h3>
              {studies.map((study) => (
                <article key={study.name} className="study">
                  <h4>
                    <a href={study.href}>
                      {study.name}
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </h4>
                  <p>{study.text}</p>
                  <BadgeList items={study.stack} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="tecnologias">
          <div className="wrap">
            <div className="section-head">
              <h2>Tecnologias que uso</h2>
              <p>Selecione uma das preenchidas em azul para ver em quais projetos usei.</p>
            </div>
            <TechExplorer />
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <h2>O que eu sei fazer com elas</h2>
            </div>

            <div className="skills">
              <div className="skill skill-ai">
                <h3>IA aplicada</h3>
                <p>
                  Conecto agentes de IA aos dados da empresa: ferramentas via MCP, busca em documentos (RAG) e validação do
                  que a IA responde.
                </p>
                <AgentDemo />
              </div>

              <div className="skill">
                <h3>Interfaces</h3>
                <p>Do protótipo no Figma ao componente pronto, com design system, em React, Angular e Blazor.</p>
                <div className="mini mini-ui" aria-hidden="true">
                  <span className="mini-swatches">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mini-field">Buscar produto</span>
                  <span className="mini-button">Salvar</span>
                </div>
              </div>

              <div className="skill">
                <h3>APIs e back-end</h3>
                <p>APIs REST, filas de processamento e tempo real com WebSocket e SSE, em Node.js e .NET.</p>
                <div className="mini mini-api" aria-hidden="true">
                  <span>
                    <b>GET</b> /produtos/:codigo
                  </span>
                  <span>
                    <b>POST</b> /pagamentos
                  </span>
                  <span>
                    <b>SSE</b> /execucoes/ao-vivo
                  </span>
                </div>
              </div>

              <div className="skill">
                <h3>Integrações</h3>
                <p>Pagamentos com Stripe e Asaas, login com Keycloak, conversas de WhatsApp e serviços do Azure.</p>
                <div className="mini mini-logos" aria-hidden="true">
                  {['Stripe', 'Keycloak', 'WhatsApp', 'Azure', 'OpenAI API'].map((name) => (
                    <span key={name}>
                      <TechLogo name={name} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill">
                <h3>Qualidade</h3>
                <p>Testes E2E com Playwright e unitários com xUnit nos fluxos que não podem falhar.</p>
                <div className="mini mini-tests" aria-hidden="true">
                  {['Entrar na conta', 'Pagar mensalidade', 'Falar com o agente'].map((name) => (
                    <span key={name}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill skill-method">
                <div>
                  <h3>IA no desenvolvimento, com a especificação antes do código</h3>
                  <p>
                    O método se chama Spec-Driven Development (SDD). A IA acelera a execução. As decisões e a revisão
                    continuam comigo.
                  </p>
                </div>
                <ol className="method">
                  {method.map((step) => (
                    <li key={step.title}>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="sobre">
          <div className="wrap about">
            <img
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
              alt="Eduardo Oliveira, de óculos e camiseta cinza"
              loading="lazy"
            />
            <div>
              <h2>Comecei pelo design das telas e fui até o servidor</h2>
              <p>
                Trabalho com front-end desde 2016 e com back-end desde 2020. Passei por interface, e-commerce, educação,
                varejo e, hoje, por agentes de IA.
              </p>
              <p>
                Essa trajetória me ajuda a olhar o sistema inteiro: a tela que a pessoa usa, a regra de negócio, a
                integração com outros serviços e o que acontece quando algo falha.
              </p>
              <p className="education">
                <strong>Formação</strong>
                Tecnólogo em Análise e Desenvolvimento de Sistemas, UNISUAM, 2024
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contato">
        <div className="wrap">
          <div className="contact-main">
            <div>
              <h2>Procurando alguém para o seu time ou para um projeto?</h2>
              <p>
                Conte o que você precisa resolver. Estou aberto a vagas de desenvolvimento e a projetos, em trabalho
                remoto ou híbrido no Rio de Janeiro.
              </p>
            </div>
            <ContactList />
          </div>
          <p className="contact-foot">{site.fullName}, Rio de Janeiro</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
