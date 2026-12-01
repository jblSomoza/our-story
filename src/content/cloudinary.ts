const widths = [320, 640, 960] as const;

export function imageAtWidth(url: string, width: number): string {
  return url.replace(/\/f_auto,q_auto,w_\d+\//, `/f_auto,q_auto,w_${width}/`);
}

export function imageSrcSet(url: string): string {
  return widths.map((width) => `${imageAtWidth(url, width)} ${width}w`).join(', ');
}
