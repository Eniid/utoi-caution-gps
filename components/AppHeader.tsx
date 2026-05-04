'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeftIcon } from './icons';
import { UTOILogo } from './Logo';

type AppHeaderProps = {
  back?: boolean | (() => void);
};

export function AppHeader({ back = false }: AppHeaderProps) {
  const router = useRouter();
  const onBack = typeof back === 'function' ? back : back ? () => router.back() : null;

  return (
    <div className="app-header">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label="Retour">
          <ArrowLeftIcon size={16} />
        </button>
      ) : (
        <div aria-hidden />
      )}
      <div className="logo-mark">
        <UTOILogo width={56} />
      </div>
    </div>
  );
}
