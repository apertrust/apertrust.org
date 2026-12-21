// The sample photos the screenshots show, each from Play Raw on discuss.pixls.us under
// CC BY-SA 4.0, credited as its licence asks: author, post and licence. A screenshot of one is
// an adaptation of it, shared under the same licence.

export type Photo = {
  author: string;
  /** The Play Raw post's title. */
  title: string;
  url: string;
};

export const photos: Record<string, Photo> = {
  "IMG0140.CR2": {
    author: "Brian Innes (Brian_Innes)",
    title: "Steam Up. Mono conversion using darktable",
    url: "https://discuss.pixls.us/t/steam-up-mono-conversion-using-darktable/33065",
  },
  "IMGP2593.PEF": {
    author: "Brian Innes (Brian_Innes)",
    title: "[PlayRaw] Oronsay Island, Skye",
    url: "https://discuss.pixls.us/t/playraw-oronsay-island-skye/5183",
  },
  "DSC5565.ARW": {
    author: "fwolny",
    title: "summer portrait",
    url: "https://discuss.pixls.us/t/summer-portrait/14077",
  },
  "DSC07592.ARW": {
    author: "Gopal Bhaskaran (gopal)",
    title: "Another colorful challenge",
    url: "https://discuss.pixls.us/t/another-colorful-challenge/58630",
  },
  "DSC0535.NEF": {
    author: "Attila_Low",
    title: "Highlight reconstruction - hard edges",
    url: "https://discuss.pixls.us/t/highlight-reconstruction-hard-edges/55378",
  },
  "DSF9520.RAF": {
    author: "Franklin Aguilar Matos (difrkaguilar)",
    title: "Mask the model to change the background color",
    url: "https://discuss.pixls.us/t/mask-the-model-to-change-the-background-color/34810",
  },
  "DSCF8379.RAF": {
    author: "Daniel Fischer (DanielLikesDT)",
    title: "Playing with different light colors",
    url: "https://discuss.pixls.us/t/playing-with-different-light-colors/48178",
  },
};

/** The authors of `files`, each once, in their order, with the post of the first photo of theirs. */
export function authors(files: string[]): Photo[] {
  const seen = new Map<string, Photo>();
  for (const file of files) {
    const photo = photos[file];
    if (!photo) throw new Error(`no credit for the sample photo ${file}`);
    if (!seen.has(photo.author)) seen.set(photo.author, photo);
  }
  return [...seen.values()];
}
