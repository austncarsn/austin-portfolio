export const films = [
  {
    "slug": "cosmic-stardust",
    "title": "Cosmic stardust",
    "category": "Cosmic",
    "description": "Violet stardust falling through a dark field.",
    "src": "/assets/films/cosmic-stardust.mp4",
    "poster": "/assets/films/cosmic-stardust.jpg",
    "duration": 8.0,
    "format": "Landscape",
    "hasAudio": true
  },
  {
    "slug": "celestial-ram",
    "title": "Celestial ram",
    "category": "Cosmic",
    "description": "A luminous ram outlined against a nebula.",
    "src": "/assets/films/celestial-ram.mp4",
    "poster": "/assets/films/celestial-ram.jpg",
    "duration": 8.0,
    "format": "Landscape",
    "hasAudio": true
  },
  {
    "slug": "amethyst-orbit",
    "title": "Amethyst orbit",
    "category": "Cosmic",
    "description": "Translucent crystals suspended above a violet orbital ring.",
    "src": "/assets/films/amethyst-orbit.mp4",
    "poster": "/assets/films/amethyst-orbit.jpg",
    "duration": 15.07,
    "format": "Portrait",
    "hasAudio": true
  },
  {
    "slug": "ethereal-flames",
    "title": "Ethereal flames",
    "category": "Motion",
    "description": "Crimson and gold flame with drifting sparks.",
    "src": "/assets/films/ethereal-flames.mp4",
    "poster": "/assets/films/ethereal-flames.jpg",
    "duration": 5.03,
    "format": "Portrait",
    "hasAudio": false
  },
  {
    "slug": "retro-racing-thrills",
    "title": "Retro racing thrills",
    "category": "Motion",
    "description": "A racing scene framed by a vintage television.",
    "src": "/assets/films/retro-racing-thrills.mp4",
    "poster": "/assets/films/retro-racing-thrills.jpg",
    "duration": 5.0,
    "format": "Square",
    "hasAudio": false
  },
  {
    "slug": "peaceful-panda-moments",
    "title": "Peaceful panda moments",
    "category": "Nature",
    "description": "A close portrait of a panda with bamboo.",
    "src": "/assets/films/peaceful-panda-moments.mp4",
    "poster": "/assets/films/peaceful-panda-moments.jpg",
    "duration": 5.0,
    "format": "Portrait",
    "hasAudio": false
  }
] as const;
export type Film = (typeof films)[number];
