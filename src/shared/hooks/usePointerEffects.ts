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
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      if (!enabled || !ref.current) {
        return;
      }
      const rect = ref.current.getBoundingClientRect();
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        setOffset({
          x: Math.max(-maxPx, Math.min(maxPx, relX * maxPx)),
          y: Math.max(-maxPx, Math.min(maxPx, relY * maxPx)),
        });
      });
    },
    [enabled, maxPx],
  );

  const onMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setOffset({ x: 0, y: 0 });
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
        transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 90ms linear',
      }
    : {};

  return { ref, style, onMouseMove, onMouseLeave };
}

export function useTilt3D<T extends HTMLElement = HTMLElement>(maxDeg = 3.2) {
  const enabled = useDesktopInteractive();
  const ref = useRef<T | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const rafRef = useRef<number | null>(null);

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      if (!enabled || !ref.current) {
        return;
      }
      const rect = ref.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        setTilt({
          rx: Number((-py * maxDeg * 2).toFixed(2)),
          ry: Number((px * maxDeg * 2).toFixed(2)),
        });
      });
    },
    [enabled, maxDeg],
  );

  const onMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setTilt({ rx: 0, ry: 0 });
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
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 110ms linear',
        willChange: 'transform',
      }
    : {};

  return { ref, style, onMouseMove, onMouseLeave };
}
