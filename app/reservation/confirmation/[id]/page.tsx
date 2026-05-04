'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { Row } from '@/components/Row';
import { CheckIcon } from '@/components/icons';
import { useReservation } from '@/lib/reservation-store';
import { DEPOSIT_AMOUNT, findRace, RACES } from '@/lib/races';

export default function ConfirmationPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const reservationId = decodeURIComponent(String(params?.id ?? 'UTOI-2026-0000'));

  const runner = useReservation((s) => s.runner);
  const reset = useReservation((s) => s.reset);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const race = findRace(runner.raceId) ?? RACES[0];
  const fullName = ((runner.first || 'Marie') + ' ' + (runner.last || 'Hoarau')).trim();
  const bibLabel = runner.bib && /^\d+$/.test(runner.bib) ? `N° ${runner.bib}` : 'Sans dossard';
  const email = runner.email || 'marie.hoarau@email.com';

  if (!hydrated) {
    return null;
  }

  return (
    <div className="page screen">
      <AppHeader />

      <div>
        <div
          style={{
            padding: '36px 24px 32px',
            textAlign: 'center',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--acc)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 22px',
              boxShadow: '0 4px 20px rgba(184, 238, 44, 0.45)',
            }}
            aria-hidden="true"
          >
            <CheckIcon size={36} color="#0a0a0a" strokeWidth={3} />
          </div>
          <div className="t-eyebrow" style={{ marginBottom: 10 }}>RÉSERVATION CONFIRMÉE</div>
          <h1 className="t-display" style={{ fontSize: 32 }}>
            BALISE
            <br />
            RÉSERVÉE.
          </h1>
          <p className="t-body" style={{ marginTop: 14 }}>
            Présentez cette page (ou le mail) au stade de distribution.
            <br />
            Vérification sur la liste des inscrits.
          </p>
          <p
            className="t-small"
            style={{ marginTop: 10, color: 'var(--ink-mute)' }}
          >
            Confirmation envoyée à{' '}
            <b style={{ color: 'var(--ink-dim)' }}>{email}</b>
          </p>
        </div>

        <div className="px py stack-lg" style={{ paddingBottom: 40 }}>
          <div className="qr-wrap">
            <div style={{ textAlign: 'center', color: '#fafaf7' }}>
              <div
                className="t-mono"
                style={{
                  fontSize: 11,
                  color: 'rgba(250, 250, 247, 0.55)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                AU NOM DE
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-archivo-black), Archivo Black, sans-serif',
                  fontWeight: 900,
                  fontSize: 32,
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  color: '#fafaf7',
                }}
              >
                {fullName}
              </div>
              <div
                className="t-body"
                style={{ color: 'rgba(250, 250, 247, 0.65)', marginTop: 14 }}
              >
                {race.name} · {race.distance}
              </div>
            </div>
            <hr
              style={{
                width: '100%',
                border: 0,
                borderTop: '1px dashed rgba(250, 250, 247, 0.18)',
                margin: 0,
              }}
            />
            <div style={{ textAlign: 'center', color: '#fafaf7' }}>
              <div
                className="t-mono"
                style={{
                  fontSize: 11,
                  color: 'rgba(250, 250, 247, 0.55)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                RÉSERVATION
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono), JetBrains Mono, monospace',
                  fontSize: 16,
                  fontWeight: 600,
                  marginTop: 4,
                  color: '#fafaf7',
                }}
              >
                {reservationId}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="t-eyebrow" style={{ marginBottom: 16 }}>DÉTAILS</div>
            <div className="stack-sm">
              <Row k="Coureur" v={fullName} />
              <Row k="Course" v={race.name} />
              <Row k="Catégorie" v={`${race.cat} · ${race.distance}`} />
              <Row k="Dossard" v={bibLabel} />
              <hr className="divider" />
              <Row k="Empreinte CB" v={`${DEPOSIT_AMOUNT} €`} />
              <Row k="Débit aujourd'hui" v="0,00 €" big accent />
            </div>
          </div>

          <div className="card flat">
            <div className="t-eyebrow" style={{ marginBottom: 16 }}>À RETENIR</div>
            <div className="stack-sm">
              {[
                ['Récupération', 'Stade de distribution, dès le 13 mai à 14h. Présentez cette page ou le mail.'],
                ['Restitution', "Ligne d'arrivée, après votre course. Empreinte annulée immédiatement."],
                ['Si oubli', `Empreinte de ${DEPOSIT_AMOUNT}€ débitée 7 jours après la fin de l'événement.`],
              ].map(([t, d], i) => (
                <div
                  key={t}
                  style={{
                    display: 'flex',
                    gap: 14,
                    alignItems: 'flex-start',
                    padding: i ? '14px 0 0' : 0,
                    borderTop: i ? '1px solid var(--line)' : 0,
                    marginTop: i ? 4 : 0,
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'var(--ink)',
                      color: 'var(--bg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    <CheckIcon size={12} strokeWidth={3} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="t-h2" style={{ fontSize: 13.5, marginBottom: 3 }}>{t}</div>
                    <div className="t-small" style={{ lineHeight: 1.5 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-block bare"
            onClick={() => {
              reset();
              router.push('/');
            }}
          >
            Recommencer la démo
          </button>

          <div className="center-text">
            <Link href="/faq" className="t-small" style={{ textDecoration: 'underline', color: 'var(--ink-mute)' }}>
              Voir la FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
