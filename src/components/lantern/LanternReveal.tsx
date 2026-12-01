import { useEffect, useRef, useState } from 'react';
import type { LanternSurprise } from '../../content/lantern';
import { imageAtWidth, imageSrcSet } from '../../content/cloudinary';
import { DAILY_LIMIT, guatemalaDayKey, nextProgress, readProgress } from './lanternUsage';
import type { LanternProgress } from './lanternUsage';
import './LanternReveal.css';

interface Props {
  surprises: LanternSurprise[];
}

const labels = {
  phrase: 'Un pensamiento para ti',
  photo: 'Una foto de nosotros',
  memory: 'Un momento de nuestra historia',
};
const STORAGE_KEY = 'our-story-lantern-daily-v1';

export default function LanternReveal({ surprises }: Props) {
  const [progress, setProgress] = useState<LanternProgress | null>(null);
  const progressRef = useRef<LanternProgress | null>(null);
  const selectedIndex = progress?.lastIndex ?? null;
  const selected = selectedIndex === null ? null : surprises[selectedIndex];

  useEffect(() => {
    const refresh = () => {
      const now = new Date();
      if (progressRef.current?.day === guatemalaDayKey(now)) return;
      let saved: string | null = null;
      try { saved = window.localStorage.getItem(STORAGE_KEY); } catch { /* El modo privado puede desactivar el almacenamiento. */ }
      const current = readProgress(saved, now, surprises.length);
      progressRef.current = current;
      setProgress(current);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const current = readProgress(event.newValue, new Date(), surprises.length);
      progressRef.current = current;
      setProgress(current);
    };
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [surprises.length]);

  const reveal = () => {
    const now = new Date();
    let saved: string | null = null;
    try { saved = window.localStorage.getItem(STORAGE_KEY); } catch { /* Se mantiene el estado en memoria. */ }
    const stored = readProgress(saved, now, surprises.length);
    const current = progressRef.current?.day === stored.day && progressRef.current.used > stored.used
      ? progressRef.current : stored;
    const next = nextProgress(current, surprises.length, now);
    if (!next) return;
    progressRef.current = next;
    setProgress(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Se mantiene el estado en memoria. */ }
  };

  const remaining = Math.max(0, DAILY_LIMIT - (progress?.used ?? 0));
  const exhausted = progress !== null && remaining === 0;

  return (
    <div className="lantern-experience">
      <button
        className={`lantern-button ${selected ? 'is-lit' : ''}`}
        type="button"
        onClick={reveal}
        disabled={progress === null || exhausted || surprises.length === 0}
        aria-label={exhausted ? 'Farolillos agotados por hoy' : selected ? 'Encender otro farolillo y revelar un recuerdo' : 'Encender farolillo y revelar un recuerdo'}
      >
        <span className="lantern-spark lantern-spark-left" aria-hidden="true">✦</span>
        <span className="lantern-spark lantern-spark-right" aria-hidden="true">✧</span>
        <span className="lantern-illustration" aria-hidden="true">
          <span className="lantern-cap" />
          <span className="lantern-glass"><span className="lantern-sun">☀</span></span>
          <span className="lantern-base" />
        </span>
        <span className="lantern-button-label">{exhausted ? 'Vuelve mañana' : selected ? 'Encender otro' : 'Encender farolillo'}</span>
      </button>

      <p className="lantern-limit" aria-live="polite">
        {progress === null ? 'Preparando el farolillo…' : exhausted
          ? 'Encendiste tus dos farolillos de hoy. Se renuevan mañana.'
          : `${remaining} ${remaining === 1 ? 'farolillo disponible' : 'farolillos disponibles'} hoy`}
      </p>

      <div className="lantern-result" aria-live="polite" aria-atomic="true">
        {selected ? (
          <article className="lantern-card" key={selectedIndex}>
            <span className="lantern-card-tag">✦ {labels[selected.kind]} ✦</span>
            <h3>{selected.title}</h3>
            {selected.image && (
              <img
                src={imageAtWidth(selected.image, 640)}
                srcSet={imageSrcSet(selected.image)}
                sizes="(max-width: 520px) calc(100vw - 4rem), 340px"
                alt={selected.imageAlt ?? selected.title}
                decoding="async"
              />
            )}
            <p>{selected.text}</p>
            {selected.date && <span className="lantern-card-date">{selected.date}</span>}
          </article>
        ) : (
          <p className="lantern-invitation">Cada farolillo guarda una pequeña sorpresa. ¿Cuál brillará hoy?</p>
        )}
      </div>
    </div>
  );
}
