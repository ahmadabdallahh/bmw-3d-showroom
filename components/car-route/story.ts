/**
 * Camera stops and card copy for the scroll-driven story on /car-route.
 * Positions reuse the same framing as the showroom presets: the car's front
 * faces +X and its side faces +Z.
 */

export interface StoryStop {
  id: string;
  title: string;
  body: string;
  specLabel: string;
  specValue: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const STORY_STOPS: StoryStop[] = [
  {
    id: "presence",
    title: "A low, unmistakable stance.",
    body: "Carbon roof, long bonnet and a wide track give the CSL its presence before it moves.",
    specLabel: "Kerb weight",
    specValue: "1,625 kg",
    position: [4.6, 2.1, 5.2],
    target: [0, 0.7, 0],
  },
  {
    id: "grille",
    title: "Air goes where it is needed.",
    body: "The large grille feeds the twin-turbo six. The splitter keeps airflow attached at speed.",
    specLabel: "Engine",
    specValue: "3.0 L inline-six",
    position: [7.4, 1.35, 0.2],
    target: [0, 0.72, 0],
  },
  {
    id: "profile",
    title: "One line from nose to tail.",
    body: "Short overhangs and an active rear wing hold the side profile clean and purposeful.",
    specLabel: "0-100 km/h",
    specValue: "3.7 s",
    position: [0, 1.5, 8.2],
    target: [0, 0.7, 0],
  },
  {
    id: "rear",
    title: "The last word belongs behind.",
    body: "Slim tail lamps, quad exhausts and a sharp diffuser close out the CSL with intent.",
    specLabel: "Top speed",
    specValue: "307 km/h",
    position: [-7.2, 1.6, 0.4],
    target: [0, 0.72, 0],
  },
];
