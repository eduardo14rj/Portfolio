import React from 'react';

/* Único desenho entre os projetos: o PDV é da Alterdata e não há captura dele aqui. */

const c = {
  night: '#03203f',
  navy: '#0b3158',
  steel: '#1c4c7c',
  cyan: '#40d2ea',
  ice: '#e8f5fa',
  sky: '#cbe5f0',
  mute: '#6d889f',
  ink: '#0a2038',
  white: '#fff',
};

const Label: React.FC<React.SVGProps<SVGTextElement>> = ({ children, ...props }) => (
  <text fontSize={16} fontWeight={600} fill={c.ink} {...props}>
    {children}
  </text>
);

const Panel: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fill?: string }> = ({ x, y, w, h, r = 14, fill = c.white }) => (
  <>
    <rect x={x} y={y + 10} width={w} height={h} rx={r} fill={c.night} opacity={0.14} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
  </>
);

const barcode = [2, 4, 2, 2, 5, 2, 3, 2, 4, 2, 2, 5];

const PdvArt: React.FC = () => {
  let offset = 74;
  return (
    <svg className="shot" viewBox="0 0 640 400" fontFamily="inherit" role="img" aria-label="Ilustração da frente de caixa: código de barras, itens e total da venda">
      <rect width="640" height="400" fill={c.ice} />
      <Panel x={40} y={36} w={560} h={328} r={16} />
      <rect x="60" y="56" width="332" height="52" rx="12" fill={c.white} stroke={c.cyan} strokeWidth="3" />
      {barcode.map((width, index) => {
        const x = offset;
        offset += width + 3;
        return <rect key={index} x={x} y="70" width={width} height="24" fill={c.ink} />;
      })}
      <g>
        <Label x="156" y="89" fontSize={18}>
          7891042330517
        </Label>
      </g>
      {[
        ['Camiseta básica', '2 un.', '79,80'],
        ['Calça jeans', '1 un.', '109,90'],
      ].map(([name, quantity, price], index) => (
        <g key={name}>
          <Label x="62" y={148 + index * 64}>
            {name}
          </Label>
          <Label x="62" y={170 + index * 64} fontSize={14} fontWeight={400} fill={c.mute}>
            {quantity}
          </Label>
          <Label x="390" y={156 + index * 64} textAnchor="end">
            {price}
          </Label>
          <path d={`M62 ${188 + index * 64}h328`} stroke={c.ice} strokeWidth="2" />
        </g>
      ))}
      <g fill={c.ice}>
        {[0, 1, 2, 3].map((column) => (
          <rect key={column} x={60 + column * 85} y="296" width="77" height="48" rx="10" />
        ))}
      </g>
      {['Buscar', 'Cliente', 'Desconto', 'Troca'].map((action, index) => (
        <Label key={action} x={98 + index * 85} y="325" textAnchor="middle" fontSize={14}>
          {action}
        </Label>
      ))}
      <path d="M412 36h172a16 16 0 0 1 16 16v296a16 16 0 0 1-16 16H412z" fill={c.navy} />
      <Label x="436" y="78" fill={c.sky} fontWeight={400}>
        Total
      </Label>
      <g>
        <Label x="436" y="114" fontSize={29} fill={c.white}>
          R$ 189,70
        </Label>
      </g>
      {['Pix', 'Cartão', 'Dinheiro'].map((method, index) => (
        <g key={method}>
          <rect x="432" y={142 + index * 46} width="148" height="38" rx="9" fill={c.steel} />
          <Label x="448" y={167 + index * 46} fill={c.white} fontWeight={500}>
            {method}
          </Label>
        </g>
      ))}
      <g>
        <rect x="432" y="296" width="148" height="48" rx="11" fill={c.cyan} />
        <Label x="506" y="326" textAnchor="middle" fontSize={17}>
          Finalizar
        </Label>
      </g>
    </svg>
  );
};

export default PdvArt;
