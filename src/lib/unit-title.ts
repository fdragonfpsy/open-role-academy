// D3: long unit titles read better as a short main title plus a subtitle. Typography only: the text is unchanged
// (the colon stays with the main part, and the two parts are joined by a space in the DOM).
export interface SplitTitle {
  main: string;
  sub: string | null;
}

export function splitTitle(title: string): SplitTitle {
  const i = title.indexOf(': ');
  if (i < 1) return { main: title, sub: null };
  const sub = title.slice(i + 2).trim();
  if (sub.length === 0) return { main: title, sub: null };
  return { main: title.slice(0, i + 1), sub };
}
