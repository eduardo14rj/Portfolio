import React, { useEffect, useState } from 'react';

type Status = 'idle' | 'copied' | 'failed';

/* `label` completa as frases: "Copiar e-mail", "e-mail copiado". */
const CopyButton: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <button type="button" className="copy swap" onClick={copy} aria-label={`Copiar ${label}`} title={`Copiar ${label}`}>
        <span data-visible={status === 'idle' || undefined}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="2.5" />
            <path d="M13 4.5A1.5 1.5 0 0 0 11.5 3h-6A2.5 2.5 0 0 0 3 5.5v6A1.5 1.5 0 0 0 4.5 13" />
          </svg>
        </span>
        <span data-visible={status !== 'idle' || undefined}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d={status === 'failed' ? 'm5.5 5.5 9 9m0-9-9 9' : 'm4.5 10.5 3.7 3.7 7.3-8.4'} />
          </svg>
        </span>
      </button>
      <span className="visually-hidden" role="status">
        {status === 'copied' && `${label} copiado`}
        {status === 'failed' && `Não foi possível copiar: ${label}`}
      </span>
    </>
  );
};

export default CopyButton;
