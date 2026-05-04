'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AppHeader } from '@/components/AppHeader';
import { Steps } from '@/components/Steps';
import { Row } from '@/components/Row';
import { CardChip, LockIcon, VisaMark } from '@/components/icons';
import { cardSchema, type CardData } from '@/lib/validators';
import { useReservation } from '@/lib/reservation-store';
import { DEPOSIT_AMOUNT, findRace } from '@/lib/races';
import { formatCardNumber, formatExpiry, formatCvc, buildReservationId } from '@/lib/format';
import { confirmCardSetup, createSetupIntent } from '@/lib/stripe';

export default function PaiementPage() {
  const router = useRouter();
  const runner = useReservation((s) => s.runner);
  const [submitting, setSubmitting] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<CardData>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      num: '',
      exp: '',
      cvc: '',
      name: runner.first && runner.last ? `${runner.first} ${runner.last}` : '',
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const num = watch('num');
  const exp = watch('exp');
  const name = watch('name');

  const race = findRace(runner.raceId);
  const fullName =
    runner.first && runner.last
      ? `${runner.first} ${runner.last}`
      : name || '';

  useEffect(() => {
    if (hydrated && !runner.raceId) {
      router.replace('/reservation/coureur');
    }
  }, [hydrated, runner.raceId, router]);

  const onSubmit = handleSubmit(async (data) => {
    setSubmitting(true);
    try {
      const intent = await createSetupIntent();
      await confirmCardSetup(intent.clientSecret, data);
      const id = buildReservationId(runner.bib);
      router.push(`/reservation/confirmation/${id}`);
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <div className="page screen">
      <AppHeader back={() => router.push('/reservation/coureur')} />

      <div className="px" style={{ paddingTop: 18, paddingBottom: 8 }}>
        <Steps current={2} total={3} />
      </div>

      <form onSubmit={onSubmit} style={{ display: 'contents' }}>
        <div className="px" style={{ paddingTop: 24, paddingBottom: 28, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span className="lock-badge">
              <LockIcon size={11} /> Stripe · 3D-Secure
            </span>
          </div>
          <h1 className="t-h1" style={{ marginBottom: 12 }}>Empreinte bancaire.</h1>
          <p className="t-body" style={{ marginBottom: 28 }}>
            Une empreinte de <b style={{ color: 'var(--ink)' }}>{DEPOSIT_AMOUNT}€</b> est posée sur
            votre carte. <b style={{ color: 'var(--ink)' }}>Aucun montant n&apos;est débité</b> tant
            que vous rendez la balise.
          </p>

          <div className="cc-card" style={{ marginBottom: 28 }}>
            <div className="cc-brand">UTOI</div>
            <CardChip />
            <div className="cc-num">{num || '•••• •••• •••• ••••'}</div>
            <div className="cc-row">
              <div>
                <div>Titulaire</div>
                <div className="cc-val">{name || 'NOM PRÉNOM'}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>Expire</div>
                <div className="cc-val">{exp || 'MM / AA'}</div>
              </div>
            </div>
          </div>

          <div className="stack">
            <div className="field">
              <label className="field-label" htmlFor="num">Numéro de carte</label>
              <div style={{ position: 'relative' }}>
                <Controller
                  control={control}
                  name="num"
                  render={({ field }) => (
                    <input
                      id="num"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      className={'field-input' + (errors.num ? ' has-error' : '')}
                      placeholder="1234 5678 9012 3456"
                      value={field.value ?? ''}
                      onChange={(e) => field.onChange(formatCardNumber(e.target.value))}
                      style={{
                        paddingRight: 56,
                        fontFamily: 'var(--font-mono), JetBrains Mono, monospace',
                        letterSpacing: '0.05em',
                      }}
                    />
                  )}
                />
                <div
                  style={{
                    position: 'absolute',
                    right: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  <VisaMark />
                </div>
              </div>
              {errors.num && <div className="field-error">{errors.num.message}</div>}
            </div>

            <div className="field-row">
              <div className="field">
                <label className="field-label" htmlFor="exp">Expiration</label>
                <Controller
                  control={control}
                  name="exp"
                  render={({ field }) => (
                    <input
                      id="exp"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      className={'field-input' + (errors.exp ? ' has-error' : '')}
                      placeholder="MM / AA"
                      value={field.value ?? ''}
                      onChange={(e) => field.onChange(formatExpiry(e.target.value))}
                      style={{ fontFamily: 'var(--font-mono), JetBrains Mono, monospace' }}
                    />
                  )}
                />
                {errors.exp && <div className="field-error">{errors.exp.message}</div>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="cvc">CVC</label>
                <Controller
                  control={control}
                  name="cvc"
                  render={({ field }) => (
                    <input
                      id="cvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      className={'field-input' + (errors.cvc ? ' has-error' : '')}
                      placeholder="•••"
                      value={field.value ?? ''}
                      onChange={(e) => field.onChange(formatCvc(e.target.value))}
                      style={{ fontFamily: 'var(--font-mono), JetBrains Mono, monospace' }}
                    />
                  )}
                />
                {errors.cvc && <div className="field-error">{errors.cvc.message}</div>}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="name">Nom du titulaire</label>
              <input
                id="name"
                autoComplete="cc-name"
                className={'field-input' + (errors.name ? ' has-error' : '')}
                placeholder="Marie Hoarau"
                {...register('name')}
              />
              {errors.name && <div className="field-error">{errors.name.message}</div>}
            </div>
          </div>

          <div className="card" style={{ marginTop: 28 }}>
            <div className="t-eyebrow" style={{ marginBottom: 16 }}>RÉCAPITULATIF</div>
            <div className="stack-sm">
              <Row k="Course" v={race ? `${race.name} 2026` : '—'} />
              <Row k="Coureur" v={fullName || '—'} />
              <Row k="Empreinte" v={`${DEPOSIT_AMOUNT} €`} />
              <hr className="divider" />
              <Row k="À débiter aujourd'hui" v="0,00 €" big accent />
            </div>
          </div>

          <div
            className="t-small"
            style={{ marginTop: 18, lineHeight: 1.6, display: 'flex', gap: 8 }}
          >
            <LockIcon size={12} />
            <span>
              Vos données sont chiffrées de bout en bout. Conforme PCI-DSS et RGPD. Aucune information
              bancaire n&apos;est stockée par l&apos;UTOI.
            </span>
          </div>
        </div>

        <div className="sticky-cta solid">
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            <LockIcon size={14} /> {submitting ? 'Validation 3D-Secure…' : 'Confirmer la réservation'}
          </button>
        </div>
      </form>
    </div>
  );
}
