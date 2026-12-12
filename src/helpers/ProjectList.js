// Vite imports every matching file at build time, so no manual import lines.
// Keys look like "../assets/project1.webp"; values are the hashed asset URLs.
const modules = import.meta.glob("../assets/project*.webp", {
  eager: true,
  import: "default",
});

// Look up an image by its filename without the extension, e.g. "project1"
const imageFor = (name) => modules[`../assets/${name}.webp`];

// Unbiased Fisher-Yates shuffle (returns a new array)
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// To add a project: drop projectN.webp into src/assets and add an entry here
// with image: "projectN".
const projects = [
  {
    name: "Note Taking Application",
    image: "project1",
    link: "https://github.com/SamB032/PyQt5-application",
    description: "Note Taking app built using PyQt5.",
  },
  {
    name: "A* Path Finding Algorithm",
    image: "project2",
    link: "https://github.com/SamB032/shortest-path-algorithm",
    description:
      "A* Path Finding Visualiser that lets users setup blocked paths.",
  },
  {
    name: "Tetris",
    image: "project3",
    link: "https://github.com/SamB032/pygame-Tetris",
    description: "Tetris game built using pygame.",
  },
  {
    name: "Portfolio website",
    image: "project4",
    link: "https://github.com/SamB032/portfolio-website",
    description:
      "Portfolio Website built using React. A display for my projects and photos.",
  },
  {
    name: "Connect4 MiniMax Algorithm",
    image: "project5",
    link: "https://github.com/SamB032/connect4",
    description:
      "React website that allows users to play against a bot using the minimax algorithm.",
  },
  {
    name: "ModelHive",
    image: "project6",
    link: "https://devpost.com/software/modelhive",
    description:
      "Real-time artificial intelligence insights. Learn how different algorithms work.",
  },
  {
    name: "Doomchad theme for Tmux",
    image: "project7",
    link: "https://github.com/SamB032/doomchad-tmux",
    description: "A doomchad theme for tmux from Nvchad neovim.",
  },
  {
    name: "Go URL Shortener",
    image: "project8",
    link: "https://github.com/SamB032/Go-URL-Shortener",
    description:
      "A full scale kubernetes deployment that allows users to access a website and shorten URLs. This uses postgres, Go HTTP standard lib and Traefik.",
  },
];

export const ProjectList = shuffle(
  projects.map((p) => {
    const src = imageFor(p.image);
    if (!src) console.warn(`ProjectList: no image found for ${p.image}`);
    return { ...p, image: src };
  })
);
