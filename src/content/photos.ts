import cloudinaryImages from './cloudinary-images.json';

export interface Photo {
  src: string;
  caption: string;
  date: string;
}

export const photos: Photo[] = [
  {
    src: cloudinaryImages['foto-uno.jpeg'],
    caption: "El comienzo de nuestra historia más bonita",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-dos.jpeg'],
    caption: "La primera vez que compartimos la emoción del juego",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-tres.jpeg'],
    caption: "Una tarde sencilla que se volvió un recuerdo especial",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-cuatro.jpeg'],
    caption: "Juntos, haciendo de cada momento una celebración",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-cinco.jpeg'],
    caption: "El recuerdo de un día lleno de risas y complicidad",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-ocho.jpeg'],
    caption: "Flores para celebrar lo especial que eres para mí",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-seis.jpeg'],
    caption: "Nuestro primer viaje juntos, entre calles y momentos inolvidables",
    date: "2026",
  },
  {
    src: cloudinaryImages['foto-siete.jpeg'],
    caption: "Un instante más de nuestra historia, guardado para siempre",
    date: "2026",
  }
];
