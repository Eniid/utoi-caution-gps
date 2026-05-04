'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { HeartIcon, PhoneIcon, PlusIcon } from '@/components/icons';

const QUESTIONS: [string, string][] = [
  [
    "C'est vraiment gratuit ?",
    "Oui, intégralement. La balise GPS est mise à disposition sans frais. Une simple empreinte bancaire de 25€ est posée en garantie pour assurer sa restitution. Aucune somme n'est prélevée si la balise est rendue.",
  ],
  [
    'Quand est-ce que je suis débité ?',
    "Vous n'êtes JAMAIS débité tant que la balise est rendue. Si la balise n'est pas rendue 7 jours après la fin de l'événement, l'empreinte de 25€ est convertie en débit pour couvrir le remplacement du matériel.",
  ],
  [
    'Mes données bancaires sont-elles en sécurité ?',
    "Le paiement est traité par Stripe (certifié PCI-DSS niveau 1). Aucune donnée bancaire n'est stockée sur les serveurs UTOI. Toutes les communications sont chiffrées en TLS 1.3 et conformes RGPD.",
  ],
  [
    'Puis-je rendre ma balise plus tard ?',
    'La restitution se fait à votre arrivée sur le stade dédié. Si vous abandonnez la course, la balise doit être restituée à un point de contrôle ou ramenée au stade central.',
  ],
  [
    'Comment fonctionne le live tracking ?',
    'Dès le départ de la course, votre position est visible en temps réel sur le portail UTOI. Un lien personnel est envoyé à votre famille. La précision est de 5m, même dans les zones blanches comme Mafate.',
  ],
  [
    "Que se passe-t-il en cas d'urgence ?",
    'La balise détecte les arrêts prolongés et les chocs. Une équipe de secours est mobilisée si nécessaire, avec votre position GPS exacte. Un bouton SOS dédié est intégré sur la balise.',
  ],
];

export default function FAQPage() {
  const router = useRouter();
  const [open, setOpen] = useState(0);

  return (
    <div className="page screen">
      <AppHeader back={() => router.push('/')} />

      <div className="px py" style={{ paddingBottom: 40, flex: 1 }}>
        <div className="t-eyebrow" style={{ marginBottom: 12 }}>TRANSPARENCE</div>
        <h1 className="t-display" style={{ fontSize: 32, marginBottom: 28 }}>
          QUESTIONS
          <br />
          FRÉQUENTES.
        </h1>

        <div>
          {QUESTIONS.map(([q, a], i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={q}>
                <button
                  id={buttonId}
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  type="button"
                >
                  <span className="q">{q}</span>
                  <span className={'faq-toggle' + (isOpen ? ' open' : '')} aria-hidden="true">
                    <PlusIcon size={14} />
                  </span>
                </button>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-a">
                    {a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="card flat" style={{ marginTop: 36 }}>
          <div className="t-eyebrow" style={{ marginBottom: 12 }}>UNE AUTRE QUESTION&nbsp;?</div>
          <div className="t-h2" style={{ fontSize: 18, marginBottom: 18 }}>
            Notre équipe répond.
          </div>
          <div className="stack-sm">
            <a
              href="tel:+262692678647"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                color: 'var(--ink-dim)',
                fontSize: 14,
              }}
            >
              <PhoneIcon size={14} /> +262 692 67 86 47
            </a>
            <a
              href="mailto:contact.utoi@gmail.com"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                color: 'var(--ink-dim)',
                fontSize: 14,
              }}
            >
              <HeartIcon size={14} /> contact.utoi@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
