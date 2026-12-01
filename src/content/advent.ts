import { photos } from './photos';
import { songs } from './songs';

export type AdventSurprise = {
  day: number;
  title: string;
  message: string;
  kind: 'letter' | 'photo' | 'song' | 'voucher' | 'activity';
  image?: string;
  imageAlt?: string;
  images?: { src: string; alt: string }[];
  songUrl?: string;
  songTitle?: string;
  voucher?: string;
};

// El orden está mezclado a propósito: cada día revela una sorpresa distinta.
export const adventSurprises: AdventSurprise[] = [
  { day: 1, kind: 'letter', title: 'Nuestro diciembre', message: 'Empiezan 24 días de pequeñas sorpresas para recordarte lo bonito que es compartir la vida contigo. Abre una cada día y deja que nuestra historia siga brillando.' },
  { day: 2, kind: 'song', title: 'Una canción para nosotros', message: 'Esta melodía me recuerda que los momentos más sencillos se vuelven especiales cuando estoy contigo.', songTitle: songs[3].title, songUrl: songs[3].url },
  { day: 3, kind: 'photo', title: 'Donde empezó todo', message: 'Volvería a este instante una y otra vez. Qué bonito saber que era el comienzo de tantos recuerdos.', image: photos[0].src, imageAlt: photos[0].caption },
  { day: 4, kind: 'voucher', title: 'Una tarde calientita', message: 'Canjeable por una caminata juntos y algo caliente para tomar. Yo invito, tú eliges cuándo.', voucher: 'Vale por chocolate caliente y una caminata' },
  { day: 5, kind: 'letter', title: 'Cinco cosas de ti', message: 'Tu sonrisa, tu manera de escuchar, la calma que me das, cómo haces especiales los días comunes y todo lo que soñamos juntos. Podría seguir contando para siempre.' },
  { day: 6, kind: 'photo', title: 'Reír contigo', message: 'Me encanta que cualquier plan puede convertirse en un recuerdo feliz si estamos juntos.', image: photos[4].src, imageAlt: photos[4].caption },
  { day: 7, kind: 'activity', title: 'Noche de película', message: 'Elige una película navideña. Yo preparo el lugar y algo rico para compartir. Nuestra única tarea será disfrutarla juntos.' },
  { day: 8, kind: 'song', title: 'Bajo las luces', message: 'Para escucharla mientras imaginamos farolillos iluminando el cielo de diciembre.', songTitle: songs[1].title, songUrl: songs[1].url },
  { day: 9, kind: 'voucher', title: 'Algo rico juntos', message: 'Hoy tienes un vale para ir a comer algo que se te antoje. El lugar lo eliges tú y la compañía la pongo yo.', voucher: 'Vale por una salida a comer' },
  { day: 10, kind: 'photo', title: 'Un recuerdo que brilla', message: 'Hay días que quisiera guardar en una cajita para volver a ellos. Este es uno de esos días.', image: photos[2].src, imageAlt: photos[2].caption },
  { day: 11, kind: 'letter', title: 'Cuando te conocí', message: 'No sabía todo lo que íbamos a vivir, pero hoy agradezco cada paso que nos trajo hasta aquí. Elegiría encontrarte otra vez.' },
  { day: 12, kind: 'voucher', title: 'Luces de Navidad', message: 'Una cita para salir a ver luces, tomar fotos y elegir juntos cuál se parece más a nuestros farolillos.', voucher: 'Vale por una cita para ver luces navideñas' },
  { day: 13, kind: 'photo', title: 'Nuestra aventura', message: 'Cada lugar se siente más bonito cuando lo descubro a tu lado. Que este sea uno de muchos viajes.', image: photos[6].src, imageAlt: photos[6].caption },
  { day: 14, kind: 'song', title: 'Amor bonito', message: 'Esta canción dice un poquito de lo que siento cuando pienso en nosotros.', songTitle: songs[2].title, songUrl: songs[2].url },
  { day: 15, kind: 'letter', title: 'Tres recuerdos', message: 'Me quedo con nuestras risas, con las conversaciones que se alargan sin darnos cuenta y con cada abrazo que hizo que todo se sintiera mejor.' },
  { day: 16, kind: 'voucher', title: 'Plan de cobija', message: 'Vale por una noche de película, cobija y tu comida favorita. Puedes canjearlo cuando quieras.', voucher: 'Vale por película y comida favorita' },
  { day: 17, kind: 'photo', title: 'Un detalle para ti', message: 'Me gusta encontrar formas pequeñas de decirte lo importante que eres para mí.', image: photos[5].src, imageAlt: photos[5].caption },
  { day: 18, kind: 'activity', title: 'Nuestro próximo sueño', message: 'Hoy quiero preguntarte algo: ¿qué aventura te gustaría que viviéramos juntos el próximo año? Guardemos la respuesta para hacerla realidad.' },
  { day: 19, kind: 'song', title: 'Nuestra banda sonora', message: 'Una canción más para escuchar cerca de ti. Hoy puedes elegir también una que quieras dedicarme.', songTitle: songs[0].title, songUrl: songs[0].url },
  { day: 20, kind: 'voucher', title: 'Buenos días, amor', message: 'Elige un día para desayunar juntos. Me encargo de prepararlo o de invitarte a tu lugar favorito.', voucher: 'Vale por un desayuno juntos' },
  { day: 21, kind: 'photo', title: 'Mi foto favorita', message: 'No importa cuántas fotos tengamos: siempre encuentro en ellas otra razón para sonreír.', image: photos[7].src, imageAlt: photos[7].caption },
  { day: 22, kind: 'letter', title: 'Lo que aprendí contigo', message: 'Aprendí que querer también es escuchar, acompañar, reír y construir recuerdos un día a la vez. Gracias por compartir conmigo este año.' },
  { day: 23, kind: 'voucher', title: 'Una cita sorpresa', message: 'Guarda este vale: organizaré una cita especial para los dos. Tú solo tendrás que acompañarme.', voucher: 'Vale por una cita sorpresa' },
  { day: 24, kind: 'letter', title: 'Feliz Navidad, mi amor', message: 'Llegamos a la última cajita, pero nuestra historia sigue. Gracias por cada momento de este año, por las risas y por el cariño que compartimos. Que nunca nos falten motivos para encender otro farolillo juntos. Te quiero.', images: [photos[0], photos[3], photos[6]].map((photo) => ({ src: photo.src, alt: photo.caption })), songTitle: songs[1].title, songUrl: songs[1].url },
];
