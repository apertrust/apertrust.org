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
  "PC210169.ORF": {
    author: "Pat David (patdavid)",
    title: "[PlayRaw] Into the Fog",
    url: "https://discuss.pixls.us/t/playraw-into-the-fog/10760",
  },
  "P1280191.ORF": {
    author: "Pat David (patdavid)",
    title: "[PlayRaw] Mairi Further",
    url: "https://discuss.pixls.us/t/playraw-mairi-further/3515",
  },
  "P6100017.ORF": {
    author: "F22",
    title: "Colourful umbrellas in the alley",
    url: "https://discuss.pixls.us/t/colourful-umbrellas-in-the-alley/59425",
  },
  "IMG1907.CR3": {
    author: "Ulrich Mueller (Popanz)",
    title: "A horrible perspective",
    url: "https://discuss.pixls.us/t/a-horrible-perspective/53644",
  },
  "PB010368.ORF": {
    author: "jeremyrh",
    title: "Sunset problem - can I get the best of both worlds?",
    url: "https://discuss.pixls.us/t/sunset-problem-can-i-get-the-best-of-both-worlds/54944",
  },
  "DSC05065.ARW": {
    author: "Hung Pham (pu.photograph)",
    title: "Cinematic Portrait in Golden Hour",
    url: "https://discuss.pixls.us/t/cinematic-portrait-in-golden-hour/54881",
  },
  "DSC3697.NEF": {
    author: "Steve (123sg)",
    title: "Hot Bread - make your sandwich!",
    url: "https://discuss.pixls.us/t/hot-bread-make-your-sandwich/58701",
  },
  "IMG9028.CR3": {
    author: "Rafael Castro (dark_photon)",
    title: "Old Danish living room",
    url: "https://discuss.pixls.us/t/old-danish-living-room/59719",
  },
  "DSC09071.ARW": {
    author: "Yannic Meyer (mino)",
    title: "Mixed Lighting Mojo",
    url: "https://discuss.pixls.us/t/mixed-lighting-mojo/62207",
  },
};

/** An author and the posts of their photos a screenshot shows. */
export type Credit = {
  author: string;
  posts: Photo[];
};

/** The authors of `files`, each once, in their order, with every post of theirs among them once. */
export function authors(files: string[]): Credit[] {
  const seen = new Map<string, Credit>();
  for (const file of files) {
    const photo = photos[file];
    if (!photo) throw new Error(`no credit for the sample photo ${file}`);
    const credit = seen.get(photo.author) ?? { author: photo.author, posts: [] };
    seen.set(photo.author, credit);
    if (!credit.posts.some((p) => p.url === photo.url)) credit.posts.push(photo);
  }
  return [...seen.values()];
}
