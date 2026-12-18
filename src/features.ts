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
};

export const features: Feature[] = [
  {
    id: "light",
    title: "Light and tone",
    text: "Set the photo's brightness and shape its tones while it is still light, before anything is fitted to your screen.",
    tools: ["Exposure", "Dynamic range", "Tones", "Tone equalizer", "Curves", "Levels"],
    shot: "Tones, its Shadows slider raised, on a sample photo",
  },
  {
    id: "colour",
    title: "Colour",
    text: "Neutralise the light the photo was taken in, then grade it.",
    tools: ["White balance", "Colour calibration", "Colour balance", "Colour equalizer", "Primaries"],
    shot: "Colour balance's wheels, grading a sample photo",
  },
  {
    id: "framing",
    title: "Framing",
    text: "Crop and straighten on the photo itself, and correct converging lines.",
    tools: ["Crop", "Rotate and perspective", "Orientation"],
    shot: "Crop's frame on a sample photo, a 3:2 ratio set",
  },
  {
    id: "finish",
    title: "Detail and finish",
    text: "Bring back clipped highlights, cut haze, and finish the picture you see.",
    tools: ["Highlight reconstruction", "Haze removal", "Soften", "Grain", "Vignetting"],
    shot: "Grain and Vignetting on a sample photo, seen close",
  },
  {
    id: "folders",
    title: "Folders and history",
    text: "Open a folder and start editing, with nothing to import first. Each photo's edit and its whole history sit in a small .apxmp file beside it.",
    tools: ["Browser", "Collections", "Import", "History", "Styles", "Metadata", "Export"],
    shot: "The Browser's thumbnails beside the History tab, listing an edit's steps in words",
  },
];
