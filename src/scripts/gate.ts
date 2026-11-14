// Botón "Ver más": muestra un anuncio bonificado (rewarded) y al terminar
// revela el artículo completo. Si no hay anuncio disponible, desbloquea igual
// (nunca se deja al lector sin contenido: Google penaliza eso).

declare global {
  interface Window {
    googletag?: any;
    triggerCustomAd?: () => Promise<unknown>;
  }
}

const KEY = 'pe_unlock_until';

function unlockedRecently() {
  try {
    return Number(localStorage.getItem(KEY) || 0) > Date.now();
  } catch {
    return false;
  }
}

function remember(minutes: number) {
  try {
    if (minutes > 0) localStorage.setItem(KEY, String(Date.now() + minutes * 60_000));
  } catch {
    /* modo privado */
  }
}

function setup(gate: HTMLElement) {
  if (gate.dataset.ready) return;
  gate.dataset.ready = '1';
  const btn = gate.querySelector<HTMLButtonElement>('[data-gate-trigger]');
  const label = gate.querySelector<HTMLElement>('[data-gate-label]');
  const status = gate.querySelector<HTMLElement>('[data-gate-status]');
  const adUnit = gate.dataset.adUnit || '';
  const minutes = Number(gate.dataset.unlockMinutes || 0);
  const original = label?.textContent || 'Ver más';

  const unlock = (viaAd: boolean) => {
    gate.dataset.locked = 'false';
    if (viaAd) remember(minutes);
    gate.dispatchEvent(new CustomEvent('pe:unlocked', { bubbles: true }));
  };

  const reset = (msg: string) => {
    if (btn) btn.disabled = false;
    if (label) label.textContent = original;
    if (status) status.textContent = msg;
  };

  if (unlockedRecently()) {
    unlock(false);
    return;
  }

  btn?.addEventListener('click', () => {
    if (!btn) return;
    btn.disabled = true;
    if (label) label.textContent = 'Cargando anuncio…';
    if (status) status.textContent = '';

    // 1) Google Ad Manager / AdSense vía GPT — formato REWARDED
    const gt = window.googletag;
    if (adUnit && gt) {
      let settled = false;
      // Si en 8 s no hay anuncio (sin inventario / bloqueador), se desbloquea
      const timer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          unlock(false);
        }
      }, 8000);
      gt.cmd = gt.cmd || [];
      gt.cmd.push(() => {
        const slot = gt.defineOutOfPageSlot(adUnit, gt.enums.OutOfPageFormat.REWARDED);
        if (!slot) {
          settled = true;
          clearTimeout(timer);
          unlock(false);
          return;
        }
        slot.addService(gt.pubads());
        const pubads = gt.pubads();
        pubads.addEventListener('rewardedSlotReady', (e: any) => {
          if (e.slot !== slot) return;
          clearTimeout(timer);
          settled = true;
          if (label) label.textContent = 'Mostrando anuncio…';
          e.makeRewardedVisible();
        });
        pubads.addEventListener('rewardedSlotGranted', (e: any) => {
          if (e.slot !== slot) return;
          unlock(true);
        });
        pubads.addEventListener('rewardedSlotClosed', (e: any) => {
          if (e.slot !== slot) return;
          gt.destroySlots([slot]);
          if (gate.dataset.locked === 'true') reset('Termina el anuncio para leer el resto.');
        });
        pubads.addEventListener('slotRenderEnded', (e: any) => {
          if (e.slot === slot && e.isEmpty && !settled) {
            settled = true;
            clearTimeout(timer);
            unlock(false);
          }
        });
        gt.enableServices();
        gt.display(slot);
      });
      return;
    }

    // 2) Otra red (Monetag, Refinery89, etc.): define window.triggerCustomAd()
    if (typeof window.triggerCustomAd === 'function') {
      window
        .triggerCustomAd()
        .then(() => unlock(true))
        .catch(() => reset('No se pudo cargar el anuncio. Inténtalo de nuevo.'));
      return;
    }

    // 3) Sin red publicitaria configurada: se desbloquea directo
    window.setTimeout(() => unlock(false), 400);
  });
}

function init() {
  document.querySelectorAll<HTMLElement>('.gate').forEach(setup);
}
init();
document.addEventListener('astro:page-load', init);
