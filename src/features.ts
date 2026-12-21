// What Apertrust does, by the job a tool does: the features page's blocks and the home
// page's cards. Names only, no counts or versions, so it stays true as tools are added; the
// changelog says what each release brings, the guide what each tool does.

export type Feature = {
  /** The block's anchor on /features/. */
  id: string;
  title: string;
  /** One sentence for the features page. */
  text: string;
  /** The tools, by their names in the app. */
  tools: string[];
  /** What its screenshot shows. */
  shot: string;
  /** The screenshot, under public/, once it is taken. */
  src?: string;
  /** The sample photo in its Viewer, if one is, for its credit. */
  viewer?: string;
  /** The sample photos among the Browser's thumbnails, for their credit. */
  browser?: string[];
};

export const features: Feature[] = [
  {
    id: "light",
    title: "Light and tone",
    text: "Set the photo's brightness and shape its tones while it is still light, before anything is fitted to your screen.",
    tools: ["Exposure", "Dynamic range", "Tones", "Tone equalizer", "Curves", "Levels"],
    shot: "Apertrust's Adjust tab with Tones open, its Highlights lowered and Shadows raised, on a steam train pulling into a station",
    src: "/images/features/light.webp",
    viewer: "IMG0140.CR2",
    browser: ["DSF9520.RAF", "DSC0535.NEF", "DSC07592.ARW"],
  },
  {
    id: "colour",
    title: "Colour",
    text: "Neutralise the light the photo was taken in, then grade it.",
    tools: ["White balance", "Colour calibration", "Colour balance", "Colour equalizer", "Primaries"],
    shot: "Colour balance's Colour grading tab, its four wheels for global, shadows, mid-tones and highlights, grading a portrait in a hat at sunset",
    src: "/images/features/colour.webp",
    viewer: "DSC5565.ARW",
    browser: ["IMGP2593.PEF", "DSF9520.RAF", "DSC0535.NEF"],
  },
  {
    id: "framing",
    title: "Framing",
    text: "Crop and straighten on the photo itself, and correct converging lines.",
    tools: ["Crop", "Rotate and perspective", "Orientation"],
    shot: "The Geometry tab, Crop's frame drawn on a kingfisher on a branch, its size and 3:2 ratio shown on the photo",
    src: "/images/features/framing.webp",
    viewer: "DSC07592.ARW",
    browser: ["DSF9520.RAF", "DSC0535.NEF", "IMG0140.CR2"],
  },
  {
    id: "finish",
    title: "Detail and finish",
    text: "Bring back clipped highlights, cut haze, and finish the picture you see.",
    tools: ["Highlight reconstruction", "Haze removal", "Soften", "Grain", "Vignetting"],
    shot: "The Effects tab with Grain open, adding film grain to a Tuscan village at sunset",
    src: "/images/features/finish.webp",
    viewer: "DSC0535.NEF",
    browser: ["IMG0140.CR2", "DSC07592.ARW", "DSCF8379.RAF"],
  },
  {
    id: "folders",
    title: "Folders and history",
    text: "Open a folder and start editing, with nothing to import first. Each photo's edit and its whole history sit in a small .apxmp file beside it.",
    tools: ["Browser", "Collections", "Import", "History", "Styles", "Metadata", "Export"],
    shot: "The Browser's grid of sixteen sample photos with their ratings and colour labels, beside the Photos tab's Collections, open on their folder, and Metadata, giving the chosen photo's camera, exposure and five edit steps",
    src: "/images/features/folders.webp",
    browser: [
      "PC210169.ORF", "P1280191.ORF", "IMGP2593.PEF", "DSC5565.ARW", "DSF9520.RAF", "DSC0535.NEF",
      "IMG0140.CR2", "DSC07592.ARW", "DSCF8379.RAF", "P6100017.ORF", "IMG1907.CR3", "PB010368.ORF",
      "DSC05065.ARW", "DSC3697.NEF", "IMG9028.CR3", "DSC09071.ARW",
    ],
  },
];
