import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

type CursorVariant = 'default' | 'link' | 'card' | 'video';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('video')) {
        setVisible(false);
        return;
      }
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, select, textarea');

      if (cursorTarget) {
        const type = cursorTarget.dataset.cursor as CursorVariant;
        setVariant(type || 'card');
      } else if (interactiveEl) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const sizeMap: Record<CursorVariant, number> = {
    default: 18,
    link: 42,
    card: 64,
    video: 72,
  };

  const labelMap: Record<CursorVariant, string> = {
    default: '',
    link: '',
    card: 'View',
    video: 'Play',
  };

  const size = sizeMap[variant];

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center rounded-full border border-cyan-400/60 bg-violet-500/15 text-[11px] font-semibold tracking-wide text-white mix-blend-screen"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        borderColor:
          variant === 'default'
            ? 'rgba(167, 139, 250, 0.55)'
            : 'rgba(34, 211, 238, 0.9)',
        backgroundColor:
          variant === 'default'
            ? 'rgba(124, 58, 237, 0.12)'
            : 'rgba(6, 182, 212, 0.18)',
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      {labelMap[variant] && <span>{labelMap[variant]}</span>}
    </motion.div>
  );
}
