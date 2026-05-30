'use client';

import { useEffect, useState } from 'react';

export function AnimatedCounter({ label, end, suffix = '', duration = 1700 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    let frame = 0;

    const counter = setInterval(() => {
      frame += 1;
      const progress = easeOut(frame / totalFrames);
      setValue(Math.round(end * progress));

      if (frame === totalFrames) {
        clearInterval(counter);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, [end, duration]);

  return (
    <div className="glass animate-slide-up rounded-[26px] p-6 text-center">
      <p className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}{suffix}</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}
