import { photos } from './photos';
import { events } from './timeline';

export type LanternSurprise = {
  kind: 'phrase' | 'photo' | 'memory';
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
  date?: string;
};

// Recuerdos y fotos ya visibles en el sitio; el farolillo no revela el Adviento.
export const lanternSurprises: LanternSurprise[] = [
  { kind: 'phrase', title: 'Una luz para ti', text: 'Contigo, hasta los días más sencillos tienen algo de magia.' },
  { kind: 'photo', title: 'El comienzo', text: photos[0].caption, image: photos[0].src, imageAlt: photos[0].caption },
  { kind: 'memory', title: events[1].title, text: events[1].description, date: events[1].date },
  { kind: 'phrase', title: 'Mi lugar favorito', text: 'No es un lugar: es cualquier momento en el que estamos juntos.' },
  { kind: 'photo', title: 'Una tarde especial', text: photos[2].caption, image: photos[2].src, imageAlt: photos[2].caption },
  { kind: 'memory', title: events[4].title, text: events[4].description, date: events[4].date },
  { kind: 'phrase', title: 'Un deseo', text: 'Que nunca nos falten historias que contar ni farolillos por encender.' },
  { kind: 'photo', title: 'Nuestra aventura', text: photos[6].caption, image: photos[6].src, imageAlt: photos[6].caption },
  { kind: 'memory', title: events[9].title, text: events[9].description, date: events[9].date },
  { kind: 'phrase', title: 'Gracias por estar', text: 'Hay personas que hacen más bonito el camino. Tú haces más bonito el mío.' },
  { kind: 'photo', title: 'Flores para ti', text: photos[5].caption, image: photos[5].src, imageAlt: photos[5].caption },
  { kind: 'memory', title: events[0].title, text: events[0].description, date: events[0].date },
];
