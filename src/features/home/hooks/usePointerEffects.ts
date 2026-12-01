import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';

export function useDesktopInteractive(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);

    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  return enabled;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>(maxPx = 5) {
  const enabled = useDesktopInteractive();
  const ref = useRef<T | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);

  const onMouseEnter = useCallback(() => {
    if (enabled && ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  }, [enabled]);

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      const el = ref.current;
      if (!enabled || !el) {
        return;
      }
      const rect = rectRef.current ?? el.getBoundingClientRect();
      rectRef.current = rect;
      if (!rect.width || !rect.height) {
        return;
      }

      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const nextX = Math.max(-maxPx, Math.min(maxPx, relX * maxPx));
      const nextY = Math.max(-maxPx, Math.min(maxPx, relY * maxPx));

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        el.style.transition = 'transform 90ms linear';
        el.style.transform = `translate3d(${nextX.toFixed(2)}px, ${nextY.toFixed(2)}px, 0)`;
      });
    },
    [enabled, maxPx],
  );

  const onMouseLeave = useCallback(() => {
    rectRef.current = null;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transition = 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)';
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const style: CSSProperties = enabled
    ? {
        transform: 'translate3d(0px, 0px, 0)',
        transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
      }
    : {};

  return { ref, style, onMouseEnter, onMouseMove, onMouseLeave };
}

export function useTilt3D<T extends HTMLElement = HTMLElement>(maxDeg = 3.2) {
  const enabled = useDesktopInteractive();
  const ref = useRef<T | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);

  const onMouseEnter = useCallback(() => {
    if (enabled && ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  }, [enabled]);

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      const el = ref.current;
      if (!enabled || !el) {
        return;
      }
      const rect = rectRef.current ?? el.getBoundingClientRect();
      rectRef.current = rect;
      if (!rect.width || !rect.height) {
        return;
      }

      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * maxDeg * 2).toFixed(2);
      const ry = (px * maxDeg * 2).toFixed(2);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        el.style.transition = 'transform 110ms linear';
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    },
    [enabled, maxDeg],
  );

  const onMouseLeave = useCallback(() => {
    rectRef.current = null;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transition = 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)';
      ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const style: CSSProperties = enabled
    ? {
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
      }
    : {};

  return { ref, style, onMouseEnter, onMouseMove, onMouseLeave };
}
