import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { AdventSurprise } from '../../content/advent';
import { imageAtWidth, imageSrcSet } from '../../content/cloudinary';
import { unlockedDay } from './adventDate';
import './AdventCalendar.css';

interface Props {
  surprises: AdventSurprise[];
}

const STORAGE_KEY = 'our-story-advent-2026';

export default function AdventCalendar({ surprises }: Props) {
  const [availableDay, setAvailableDay] = useState(0);
  const [opened, setOpened] = useState<number[]>([]);
  const [selected, setSelected] = useState<AdventSurprise | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const refreshDate = () => setAvailableDay(unlockedDay(new Date()));
    refreshDate();
    const timer = window.setInterval(refreshDate, 30_000);

    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) {
        setOpened(saved.filter((day): day is number => Number.isInteger(day) && day >= 1 && day <= 24));
      }
    } catch {
      // Un dato guardado inválido no debe impedir abrir el calendario.
    }

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const page = document.querySelector('main');
    const wasInert = page?.inert ?? false;
    const previousOverflow = document.body.style.overflow;
    if (page) page.inert = true;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      } else if (event.key === 'Tab') {
        const controls = dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.current?.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.current?.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (page) page.inert = wasInert;
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [selected]);

  const open = (surprise: AdventSurprise) => {
    if (surprise.day > unlockedDay(new Date())) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    setSelected(surprise);
    if (!opened.includes(surprise.day)) {
      const next = [...opened, surprise.day];
      setOpened(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // El calendario sigue funcionando si el almacenamiento está desactivado.
      }
    }
  };

  const progress = opened.filter((day) => day <= availableDay).length;

  return (
    <div className="advent">
      <div className="advent-intro">
        <span className="advent-sun" aria-hidden="true">☀</span>
        <p>{availableDay === 0 ? 'La primera cajita se abrirá el 1 de diciembre de 2026.' : `${progress} de 24 recuerdos abiertos`}</p>
        <span className="advent-sun" aria-hidden="true">☀</span>
      </div>

      <div className="advent-grid">
        {surprises.map((surprise) => {
          const locked = surprise.day > availableDay;
          const seen = opened.includes(surprise.day);
          return (
            <button
              key={surprise.day}
              type="button"
              className={`advent-box ${locked ? 'is-locked' : seen ? 'is-opened' : 'is-ready'}`}
              disabled={locked}
              onClick={() => open(surprise)}
              aria-label={`Día ${surprise.day}: ${locked ? 'disponible a partir del ' + surprise.day + ' de diciembre' : seen ? 'volver a abrir' : 'abrir sorpresa'}`}
            >
              <span className="advent-box-snow" aria-hidden="true">✦</span>
              <span className="advent-box-ribbon" aria-hidden="true" />
              <span className="advent-box-number">{surprise.day}</span>
              <span className="advent-box-symbol" aria-hidden="true">{locked ? '✧' : seen ? '🏮' : '☀'}</span>
              <span className="advent-box-status" aria-hidden="true">{locked ? 'Próximamente' : seen ? 'Abrir de nuevo' : 'Abrir'}</span>
            </button>
          );
        })}
      </div>

      {selected && createPortal(
        <div className="advent-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div ref={dialog} className="advent-modal" role="dialog" aria-modal="true" aria-labelledby="advent-modal-title" aria-describedby="advent-modal-message">
            <button ref={closeButton} type="button" className="advent-close" onClick={() => setSelected(null)} aria-label="Cerrar carta">×</button>
            <div className="advent-modal-lantern" aria-hidden="true">🏮</div>
            <p className="advent-modal-day">✦ Día {selected.day} de diciembre ✦</p>
            <h3 id="advent-modal-title">{selected.title}</h3>
            {selected.image && <img className="advent-modal-image" src={selected.image} srcSet={imageSrcSet(selected.image)} sizes="(max-width: 540px) calc(100vw - 5rem), 340px" alt={selected.imageAlt ?? selected.title} loading="lazy" />}
            {selected.images && <div className="advent-collage">{selected.images.map((photo) => <img key={photo.src} src={imageAtWidth(photo.src, 320)} srcSet={imageSrcSet(photo.src)} sizes="(max-width: 540px) calc((100vw - 6rem) / 3), 145px" alt={photo.alt} loading="lazy" />)}</div>}
            <p id="advent-modal-message" className="advent-modal-message">{selected.message}</p>
            {selected.voucher && <div className="advent-voucher"><span>Un regalo para compartir</span><strong>{selected.voucher}</strong><small>Guarda esta carta para canjearla juntos ♡</small></div>}
            {selected.songUrl && <a className="advent-song-link" href={selected.songUrl} target="_blank" rel="noopener noreferrer">♫ Escuchar {selected.songTitle}</a>}
            <span className="advent-modal-footer" aria-hidden="true">☀ ✦ ☀</span>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
