import { useState } from 'react';

/**
 * Quiénes te reciben: cada persona recortada sobre un círculo de color suave,
 * con la cabeza saliéndose por arriba. Al pasar el mouse (o tocarla en el
 * teléfono) se inclina y saluda con su propia frase.
 *
 * Las fotos vienen de lugares distintos; recortadas y sobre el mismo tipo de
 * círculo se leen como un equipo. Los cuatro tonos son de la paleta de la
 * marca, aclarados para que no compitan con las caras.
 */
const TONOS = ['#c3d9c9', '#f2e0b3', '#efc9b5', '#cddbe4'];

export default function StaffCirculos({ staff, t }) {
  // En el teléfono no hay hover: tocar a alguien lo hace saludar, tocar de
  // nuevo (o a otro) lo apaga.
  const [tocado, setTocado] = useState(null);

  return (
    <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
      {staff.map((p, i) => {
        const activo = tocado === i;
        return (
          <li key={p.nombre} className="group min-w-0 text-center">
            <button
              type="button"
              onClick={() => setTocado(activo ? null : i)}
              aria-label={`${p.nombre}: ${t.saludos[p.id]}`}
              className="relative block aspect-[4/5] w-full rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span
                aria-hidden
                className="absolute inset-x-[4%] bottom-0 aspect-square rounded-full"
                style={{ background: TONOS[i % TONOS.length] }}
              />
              {/* La persona se recorta sólo por abajo, con la curva del
                  círculo: arriba queda libre para que la cabeza se salga. */}
              <span
                className={`absolute inset-x-[4%] inset-y-0 origin-bottom transition-transform duration-base ease-standard motion-reduce:transition-none [@media(hover:hover)]:group-hover:-rotate-[4deg] group-focus-within:-rotate-[4deg] ${activo ? '-rotate-[4deg]' : ''}`}
                style={{ clipPath: 'inset(-60% 0 0 0 round 0 0 999px 999px)' }}
              >
                <img
                  src={p.foto}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full origin-bottom scale-[1.08] object-cover object-top"
                />
              </span>
              <span
                aria-hidden
                className={`pointer-events-none absolute -top-[9%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-[0_6px_16px_-8px_rgba(44,61,52,.5)] transition-[opacity,transform] duration-base ease-standard motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${activo ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'}`}
              >
                {t.saludos[p.id]}
              </span>
            </button>
            <p className="mt-3 font-semibold leading-tight text-ink transition-colors duration-base [@media(hover:hover)]:group-hover:text-primary-700">
              {p.nombre}
            </p>
            <p className="text-sm text-ink-muted">{t.roles[p.rol]}</p>
          </li>
        );
      })}
    </ul>
  );
}
