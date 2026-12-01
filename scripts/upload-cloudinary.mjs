import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { parse } from 'node:path';

const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: apiSecret } = process.env;
if (!cloudName || !apiKey || !apiSecret) {
  throw new Error('Faltan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY o CLOUDINARY_API_SECRET en .env.local.');
}

const photoDir = new URL('../media-originals/photos/', import.meta.url);
const files = (await readdir(photoDir)).filter((name) => /\.jpe?g$/i.test(name)).sort();
if (files.length !== 8) throw new Error(`Se esperaban 8 fotos en media-originals/photos; se encontraron ${files.length}.`);

const urls = {};
for (const file of files) {
  const id = parse(file).name;
  const publicId = `our-story/${id}`;
  const timestamp = Math.floor(Date.now() / 1000);
  const params = `overwrite=false&public_id=${publicId}&timestamp=${timestamp}`;
  const signature = createHash('sha1').update(params + apiSecret).digest('hex');
  const form = new FormData();
  form.append('file', new Blob([await readFile(new URL(file, photoDir))], { type: 'image/jpeg' }), file);
  form.append('api_key', apiKey);
  form.append('timestamp', String(timestamp));
  form.append('public_id', publicId);
  form.append('overwrite', 'false');
  form.append('signature', signature);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const result = await response.json();
  if (!response.ok || result.public_id !== publicId || typeof result.secure_url !== 'string') {
    throw new Error(`No se pudo subir ${file}: ${result.error?.message ?? response.status}`);
  }
  urls[file] = result.secure_url.replace('/image/upload/', '/image/upload/f_auto,q_auto,w_960/');
  process.stdout.write(`${file}: ${result.existing ? 'ya existía' : 'subida'}\n`);
}

const manifest = new URL('../src/content/cloudinary-images.json', import.meta.url);
await writeFile(manifest, `${JSON.stringify(urls, null, 2)}\n`, 'utf8');
process.stdout.write('Manifest de ocho imágenes generado en src/content/cloudinary-images.json.\n');
