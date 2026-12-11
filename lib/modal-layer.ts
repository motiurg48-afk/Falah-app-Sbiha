'use client';

import { useEffect, useRef } from 'react';

let activeLayers = 0;
let suppressNextPop = false;

export function pushUiLayer() {
  activeLayers += 1;
}

export function popUiLayer() {
  activeLayers = Math.max(0, activeLayers - 1);
}

export function hasActiveUiLayer() {
  return activeLayers > 0;
}

export function setSuppressNextPop() {
  suppressNextPop = true;
}

export function consumeSuppressNextPop() {
  const v = suppressNextPop;
  suppressNextPop = false;
  return v;
}

// Makes an overlay (modal/drawer/chat panel) participate in browser/hardware
// back: while `active`, a back press closes it instead of navigating away or
// triggering the exit dialog. Mount with a stable onClose.
export function useBackClose(active: boolean, onClose: () => void) {
  const closedByBack = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!active) return;
    if (typeof window === 'undefined') return;
    closedByBack.current = false;
    pushUiLayer();
    window.history.pushState({ arsianLayer: true }, '');
    const onPop = () => {
      closedByBack.current = true;
      onCloseRef.current();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (!closedByBack.current) {
        setSuppressNextPop();
        window.history.back();
      }
      popUiLayer();
    };
  }, [active]);
}
