import type { CardData } from './validators';

export async function createSetupIntent() {
  return { clientSecret: 'pi_mock_' + Date.now() };
}

export async function confirmCardSetup(_clientSecret: string, _card: CardData) {
  await new Promise((r) => setTimeout(r, 1500));
  return {
    setupIntent: {
      id: 'si_' + Math.random().toString(36).slice(2, 11),
    },
  };
}
