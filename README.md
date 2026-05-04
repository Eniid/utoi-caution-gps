# UTOI · Caution Balise GPS

Site Next.js 14 (App Router + TypeScript) pour la réservation de balises GPS sur les courses
**Ultra Trail des Géants** et **Speed'Goat 128**. Empreinte CB en garantie via Stripe : aucun
débit si la balise est rendue.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Écran |
|---|---|
| `/` | Landing |
| `/reservation/coureur` | Étape 1 — infos coureur |
| `/reservation/paiement` | Étape 2 — empreinte CB (Stripe placeholder) |
| `/reservation/confirmation/[id]` | Étape 3 — confirmation + QR |
| `/faq` | FAQ / transparence |
| `emails/confirmation.html` | Template email standalone (Resend / Postmark) |

## Stack

- **Next.js 14** (App Router, React 18, Server + Client Components)
- **TypeScript** strict
- **react-hook-form + zod** pour la validation
- **zustand** (persisté en `localStorage`) pour le state du flow réservation
- **Google Fonts** via `next/font` : Archivo, Archivo Black, Inter Tight, JetBrains Mono
- **CSS variables** (light mode UTOI par défaut) — pas de Tailwind, tokens en `app/globals.css`

## Design tokens

Tous les tokens (couleurs, typo, radius, ombres) sont définis comme variables CSS dans
`app/globals.css`. Light mode par défaut (`--bg: #f7f6f1`), accent vert acide UTOI réservé
aux moments-clé (chip "100% offert", checkmark de confirmation, montant à débiter).
Dark mode opt-in via `.dark` sur un parent.

## Stripe (placeholder MVP)

`lib/stripe.ts` simule un `SetupIntent` pour le MVP. Quand le client est prêt à brancher
Stripe en vrai :

1. Installer `@stripe/stripe-js` + `@stripe/react-stripe-js`
2. Remplacer `lib/stripe.ts` par les vrais appels (créer `SetupIntent` côté serveur, confirmer
   côté client avec `stripe.confirmCardSetup`)
3. Remplacer le form custom de `/reservation/paiement` par `<Elements>` + `<PaymentElement>`

## QR code

Le composant `components/QRCode.tsx` est un mockup décoratif (grille 21×21 déterministe).
Pour la prod, swap avec `qrcode.react` (déjà dans les dépendances) :

```tsx
import { QRCodeSVG } from 'qrcode.react';
<QRCodeSVG value={reservationId} size={200} bgColor="#fff" fgColor="#000" />
```

## TODO post-MVP

- [ ] Brancher Stripe en mode live (SetupIntent + manual capture)
- [ ] Connecter la base coureurs UTOI pour le matching identité
- [ ] Implémenter le dashboard `/admin/reservations`
- [ ] Brancher Resend/Postmark pour l'envoi d'emails
- [ ] Remplacer le hero SVG placeholder par une vraie photo trail (UTG / Mafate)
- [ ] Webhook Stripe pour gérer les empreintes / débits
- [ ] Tests Lighthouse > 90 (Performance + Accessibility)

## Déploiement Hostinger

Hostinger Cloud avec Node.js :

```bash
npm run build
npm run start
```

Configurer le domaine + HTTPS Let's Encrypt côté Hostinger. Si Hostinger Shared est imposé,
basculer en export statique (sans Server Actions). Le projet actuel ne dépend pas de Server
Actions, donc `next export` est faisable si nécessaire.

## Contact

UTOI · Association loi 1901
28e Avenue Marcel Hoarau, 97490 Sainte-Clotilde
+262 692 67 86 47 · contact.utoi@gmail.com
