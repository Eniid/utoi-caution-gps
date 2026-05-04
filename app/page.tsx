import Link from 'next/link';
import { HeroPhoto } from '@/components/HeroPhoto';
import { Reassure } from '@/components/Reassure';
import { UTOILogo } from '@/components/Logo';
import {
  ArrowRightIcon,
  EyeIcon,
  GiftIcon,
  GPSIcon,
  LockIcon,
  ShieldIcon,
} from '@/components/icons';
import { DEPOSIT_AMOUNT } from '@/lib/races';

const STEPS: [string, string][] = [
  ['Vous réservez', 'Maintenant, en 2 minutes · empreinte CB en garantie.'],
  ['Vous récupérez', 'Au stade de distribution, sur présentation du QR code.'],
  ['Vous rendez', "À l'arrivée. Empreinte annulée. Aucun débit."],
];

export default function LandingPage() {
  const amount = DEPOSIT_AMOUNT;

  return (
    <div className="desktop-split">
      <aside className="left" aria-hidden="true">
        <div className="desktop-photo">
          <HeroPhoto label="UTG 2026 · La Réunion" />
        </div>
        <div className="desktop-content">
          <UTOILogo width={112} variant="dark" />
          <div>
            <div className="t-eyebrow" style={{ marginBottom: 12 }}>UTOI · ÉDITION 2026</div>
            <h1 className="t-display">VOTRE TRACE.<br />VOTRE SÉCURITÉ.</h1>
            <p className="t-body" style={{ marginTop: 24, maxWidth: 460 }}>
              Empruntez votre balise GPS pour l&apos;Ultra Trail des Géants et le Speed&apos;Goat 128.
              Suivi en direct, secours alerté instantanément, vos proches qui vibrent à chaque kilomètre.
            </p>
          </div>
          <div className="desktop-reassure">
            <div className="dr-item">
              <div className="dr-ico"><ShieldIcon size={18} /></div>
              <div className="dr-ttl">Sécurité d&apos;abord</div>
              <div className="dr-dsc">Secours alerté en direct</div>
            </div>
            <div className="dr-item">
              <div className="dr-ico"><EyeIcon size={18} /></div>
              <div className="dr-ttl">Vos proches vous suivent</div>
              <div className="dr-dsc">Live tracking partageable</div>
            </div>
            <div className="dr-item">
              <div className="dr-ico"><GPSIcon size={18} /></div>
              <div className="dr-ttl">Précision certifiée</div>
              <div className="dr-dsc">Galileo + GPS · 5 m</div>
            </div>
          </div>
        </div>
      </aside>

      <section className="right">
        <div className="page screen">
          <div>
            <div className="hero">
              <HeroPhoto />
              <div className="hero-content">
                <div className="hero-top">
                  <UTOILogo width={56} variant="dark" />
                </div>
                <div className="hero-bottom">
                  <div className="t-eyebrow">UTOI · ÉDITION 2026</div>
                  <h1 className="t-display">
                    VOTRE TRACE.
                    <br />
                    VOTRE SÉCURITÉ.
                  </h1>
                  <p className="t-body">
                    Empruntez votre balise GPS pour l&apos;
                    <b>Ultra Trail des Géants</b> et le{' '}
                    <b>Speed&apos;Goat 128</b>. Suivi en direct, secours alerté
                    instantanément, vos proches qui vibrent à chaque kilomètre.
                  </p>
                </div>
              </div>
            </div>

            <div className="px stack-lg" style={{ paddingBottom: 40 }}>
              <div
                style={{
                  background: 'var(--bg-soft)',
                  border: '1px solid var(--line-strong)',
                  borderRadius: 'var(--r-lg)',
                  padding: 24,
                  boxShadow: 'var(--shadow-md)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <span className="hl-chip" style={{ marginBottom: 18 }}>
                  <GiftIcon size={13} /> 100% OFFERT
                </span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: 16,
                    marginTop: 4,
                  }}
                >
                  <div className="t-h1" style={{ flex: 1, fontSize: 24, lineHeight: 1.1 }}>
                    Aucun débit
                    <br />
                    si la balise
                    <br />
                    rentre.
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="t-eyebrow" style={{ marginBottom: 4, fontSize: 10 }}>EMPREINTE</div>
                    <div className="big-num">
                      {amount}
                      <span className="cur">€</span>
                    </div>
                  </div>
                </div>
                <p className="t-body" style={{ marginTop: 18, fontSize: 14 }}>
                  On enregistre simplement votre carte en garantie. L&apos;empreinte de {amount}€ est
                  débitée <span className="hl-mark">uniquement</span> si la balise n&apos;est pas rendue.
                </p>
              </div>

              <div className="reassure-section">
                <div className="t-eyebrow" style={{ marginBottom: 14 }}>POURQUOI L&apos;EMPRUNTER</div>
                <div className="reassure-row">
                  <Reassure
                    icon={<ShieldIcon size={18} />}
                    title="Sécurité d'abord"
                    desc="Détection automatique en cas d'arrêt prolongé. Les secours géolocalisent votre position en temps réel."
                  />
                  <Reassure
                    icon={<EyeIcon size={18} />}
                    title="Vos proches vous suivent"
                    desc="Lien de live tracking partageable. Famille et supporters vibrent à chaque relais."
                  />
                  <Reassure
                    icon={<GPSIcon size={18} />}
                    title="Précision certifiée"
                    desc="Balise Galileo + GPS. Fonctionne dans Mafate et toutes les zones blanches du parcours."
                  />
                </div>
              </div>

              <div>
                <div className="t-eyebrow" style={{ marginBottom: 18 }}>EN 3 ÉTAPES</div>
                <div className="steps-list">
                  {STEPS.map(([t, d], i) => (
                    <div key={i} className="step-item">
                      <div className="step-circle">{i + 1}</div>
                      <div>
                        <div className="t-h2" style={{ fontSize: 16, marginBottom: 4 }}>
                          {t}
                        </div>
                        <div className="t-body" style={{ fontSize: 14 }}>{d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link href="/reservation/coureur" className="btn btn-primary btn-block">
                  Réserver ma balise · Gratuit
                  <ArrowRightIcon size={16} />
                </Link>
                <div
                  className="t-small"
                  style={{
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <LockIcon size={11} /> Empreinte de {amount}€ · Aucun débit si rendue
                </div>
              </div>

              <div className="card flat" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <UTOILogo width={36} />
                <div style={{ flex: 1 }}>
                  <div className="t-h2" style={{ fontSize: 13, marginBottom: 2 }}>
                    UTOI · Association loi 1901
                  </div>
                  <div className="t-small">Paiement Stripe · Conforme PCI-DSS &amp; RGPD</div>
                </div>
                <LockIcon size={18} color="var(--ink-mute)" />
              </div>

              <div className="center-text">
                <Link
                  href="/faq"
                  className="t-small"
                  style={{ textDecoration: 'underline', color: 'var(--ink-mute)' }}
                >
                  Une question ? Voir la FAQ
                </Link>
              </div>
            </div>
          </div>

          <div className="sticky-cta solid">
            <Link href="/reservation/coureur" className="btn btn-primary btn-block">
              Réserver ma balise · Gratuit
              <ArrowRightIcon size={16} />
            </Link>
            <div
              className="t-small"
              style={{
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <LockIcon size={11} /> Empreinte de {amount}€ · Aucun débit si rendue
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
