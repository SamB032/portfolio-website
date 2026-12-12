// Convert with: cwebp file.jpeg -o file.webp

// Vite imports every matching file at build time, so no manual import lines.
// Keys look like "../assets/photo12.webp"; values are the hashed asset URLs.
const modules = import.meta.glob("../assets/photo*.webp", {
  eager: true,
  import: "default",
});

// Metadata keyed by filename (without extension).
// To add a photo: drop photoN.webp into src/assets and add one line here.
const meta = {
  photo1: { alt: "On top of the Empire State Building, New York", width: 921, height: 414 },
  photo2: { alt: "Times Square, New York", width: 921, height: 414 },
  photo3: { alt: "Newgale Beach, Pembrokeshire, Wales", width: 921, height: 690 },
  photo4: { alt: "Blaen y Glyn Waterfalls, Brecon, Wales", width: 921, height: 690 },
  photo5: { alt: "Nash Point, Vale of Glamorgan, Wales", width: 921, height: 690 },
  photo6: { alt: "Roath Park, Cardiff, Wales", width: 921, height: 415 },
  photo7: { alt: "Daffodil", width: 980, height: 600 },
  photo8: { alt: "Tree", width: 921, height: 518 },
  photo9: { alt: "Plant", width: 921, height: 518 },
  photo10: { alt: "Trogir, Croatia", width: 480, height: 250 },
  photo11: { alt: "Trogir Castle, Croatia", width: 920, height: 500 },
  photo12: { alt: "Klis Fortress, Croatia", width: 920, height: 500 },
  photo13: { alt: "Split, Croatia", width: 480, height: 300 },
  photo14: { alt: "Seiser Alm, Italy", width: 800, height: 480 },
  photo15: { alt: "Cinque Torri, Italy", width: 480, height: 250 },
  photo17: { alt: "Venice, Italy", width: 800, height: 400 },
  photo20: { alt: "Torpantau, Brecon, Wales", width: 850, height: 580 },
  photo21: { alt: "Sunset at Newgale, Wales", width: 920, height: 420 },
  photo22: { alt: "Lago di Braies, Italy", width: 980, height: 480 },
  photo23: { alt: "The Round Tower, Copenhagen, Denmark", width: 880, height: 430 },
  photo24: { alt: "Black and white photo, Denmark", width: 620, height: 380 },
  photo25: { alt: "Black and white photo, Denmark", width: 720, height: 380 },
  photo26: { alt: "Amalienborg Palace, Copenhagen, Denmark", width: 890, height: 480 },
  photo27: { alt: "Rosenborg Castle, Copenhagen, Denmark", width: 680, height: 380 },
  photo30: { alt: "Malmö, Sweden", width: 720, height: 360 },
  photo31: { alt: "Brynea, Wales", width: 720, height: 360 },
  photo32: { alt: "Bergen, Norway", width: 680, height: 320 },
  photo33: { alt: "Norway", width: 680, height: 320 },
  photo35: { alt: "France", width: 720, height: 320 },
  photo37: { alt: "Cwmcarn, Wales", width: 930, height: 620 },
  photo38: { alt: "Norway", width: 820, height: 320 },
  photo39: { alt: "Norway", width: 620, height: 320 },
  photo40: { alt: "Nyhavn, Copenhagen, Denmark", width: 620, height: 280 },
};

// Unbiased Fisher-Yates shuffle (returns a new array)
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const photos = Object.entries(modules).flatMap(([path, src]) => {
  const name = path.split("/").pop().replace(/\.webp$/, "");
  const info = meta[name];

  // Skip (and warn about) any file without metadata, since the grid needs width/height
  if (!info) {
    console.warn(`PhotoList: no metadata for ${name}, skipping`);
    return [];
  }
  return [{ src, ...info }];
});

export const images = shuffle(photos);
