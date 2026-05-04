'use client';

import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AppHeader } from '@/components/AppHeader';
import { Steps } from '@/components/Steps';
import { RaceChip } from '@/components/RaceChip';
import { ArrowRightIcon, GPSIcon, ShieldIcon } from '@/components/icons';
import { RACES } from '@/lib/races';
import { runnerSchema, type RunnerData } from '@/lib/validators';
import { useReservation } from '@/lib/reservation-store';
import { formatDob } from '@/lib/format';

export default function CoureurPage() {
  const router = useRouter();
  const setRunner = useReservation((s) => s.setRunner);
  const stored = useReservation((s) => s.runner);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RunnerData>({
    resolver: zodResolver(runnerSchema),
    defaultValues: {
      raceId: stored.raceId,
      first: stored.first ?? '',
      last: stored.last ?? '',
      email: stored.email ?? '',
      dob: stored.dob ?? '',
      bib: stored.bib ?? '',
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = handleSubmit((data) => {
    setRunner(data);
    router.push('/reservation/paiement');
  });

  return (
    <div className="page screen">
      <AppHeader back={() => router.push('/')} />

      <div className="px" style={{ paddingTop: 18, paddingBottom: 8 }}>
        <Steps current={1} total={3} />
      </div>

      <form onSubmit={onSubmit} style={{ display: 'contents' }}>
        <div className="px" style={{ paddingTop: 24, paddingBottom: 28, flex: 1 }}>
          <div className="t-eyebrow" style={{ marginBottom: 10 }}>VOTRE COURSE</div>
          <h1 className="t-h1" style={{ marginBottom: 22 }}>
            Quelle course allez-vous courir&nbsp;?
          </h1>

          <div className="stack-sm" style={{ marginBottom: 36 }}>
            <Controller
              control={control}
              name="raceId"
              render={({ field }) => (
                <>
                  {RACES.map((r) => (
                    <RaceChip
                      key={r.id}
                      race={r}
                      selected={field.value === r.id}
                      onSelect={() => field.onChange(r.id)}
                    />
                  ))}
                </>
              )}
            />
            {errors.raceId && (
              <div className="field-error">{errors.raceId.message as string}</div>
            )}
            <div
              className="t-small"
              style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <GPSIcon size={11} /> Balises disponibles uniquement sur les courses longues.
            </div>
          </div>

          <div className="t-eyebrow" style={{ marginBottom: 10 }}>VOTRE IDENTITÉ</div>
          <h2 className="t-h1" style={{ marginBottom: 22 }}>
            Comme à l&apos;inscription course.
          </h2>

          <div className="stack">
            <div className="field-row">
              <div className="field">
                <label className="field-label" htmlFor="first">Prénom</label>
                <input
                  id="first"
                  className={'field-input' + (errors.first ? ' has-error' : '')}
                  placeholder="Marie"
                  autoComplete="given-name"
                  {...register('first')}
                />
                {errors.first && <div className="field-error">{errors.first.message}</div>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="last">Nom</label>
                <input
                  id="last"
                  className={'field-input' + (errors.last ? ' has-error' : '')}
                  placeholder="Hoarau"
                  autoComplete="family-name"
                  {...register('last')}
                />
                {errors.last && <div className="field-error">{errors.last.message}</div>}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className={'field-input' + (errors.email ? ' has-error' : '')}
                placeholder="marie.hoarau@email.re"
                {...register('email')}
              />
              {errors.email && <div className="field-error">{errors.email.message}</div>}
            </div>

            <div className="field-row">
              <div className="field">
                <label className="field-label" htmlFor="dob">Date de naissance</label>
                <Controller
                  control={control}
                  name="dob"
                  render={({ field }) => (
                    <input
                      id="dob"
                      inputMode="numeric"
                      autoComplete="bday"
                      className={'field-input' + (errors.dob ? ' has-error' : '')}
                      placeholder="JJ / MM / AAAA"
                      value={field.value ?? ''}
                      onChange={(e) => field.onChange(formatDob(e.target.value))}
                    />
                  )}
                />
                {errors.dob && <div className="field-error">{errors.dob.message}</div>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="bib">
                  Dossard <span className="opt">facultatif</span>
                </label>
                <input
                  id="bib"
                  inputMode="numeric"
                  className="field-input"
                  placeholder="N° 1247"
                  {...register('bib')}
                />
              </div>
            </div>
          </div>

          <div
            className="card flat"
            style={{ marginTop: 28, display: 'flex', gap: 14, alignItems: 'flex-start' }}
          >
            <ShieldIcon size={18} color="var(--ink)" />
            <div>
              <div className="t-h2" style={{ fontSize: 14, marginBottom: 4 }}>
                Pourquoi ces infos&nbsp;?
              </div>
              <div className="t-small" style={{ lineHeight: 1.55 }}>
                Pour s&apos;assurer que vous êtes bien le coureur inscrit. Si plusieurs personnes portent
                le même nom, votre date de naissance permet de vous identifier sans ambiguïté.
              </div>
            </div>
          </div>
        </div>

        <div className="sticky-cta solid">
          <button type="submit" className="btn btn-primary btn-block">
            Continuer
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
