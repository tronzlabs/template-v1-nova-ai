// Placeholder gradient image data used across the app to simulate AI outputs.
// Using pure SVG data URIs keeps the app fully offline and avoids network 404s.

function svgGradient({ from = "#8B5CF6", via = "#EC4899", to = "#06B6D4", label = "Nova" }) {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='${from}'/>
          <stop offset='50%' stop-color='${via}'/>
          <stop offset='100%' stop-color='${to}'/>
        </linearGradient>
        <radialGradient id='r' cx='0.3' cy='0.3' r='0.8'>
          <stop offset='0%' stop-color='white' stop-opacity='0.25'/>
          <stop offset='100%' stop-color='white' stop-opacity='0'/>
        </radialGradient>
      </defs>
      <rect width='800' height='800' fill='url(#g)'/>
      <rect width='800' height='800' fill='url(#r)'/>
      <g font-family='Inter, system-ui, sans-serif' fill='white' fill-opacity='0.85'>
        <text x='40' y='760' font-size='28' font-weight='700'>${label}</text>
      </g>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_IMAGES = [
  { id: "img-1", title: "Neon samurai in Tokyo rain",   style: "Cyberpunk",   from: "#8B5CF6", via: "#EC4899", to: "#06B6D4" },
  { id: "img-2", title: "Dreamy pastel cloudscape",     style: "Dreamy",      from: "#F472B6", via: "#A78BFA", to: "#60A5FA" },
  { id: "img-3", title: "Holographic jellyfish",        style: "Surreal",     from: "#06B6D4", via: "#3B82F6", to: "#8B5CF6" },
  { id: "img-4", title: "Retro arcade portrait",        style: "Retro",       from: "#EC4899", via: "#F59E0B", to: "#8B5CF6" },
  { id: "img-5", title: "Minimal studio portrait",      style: "Editorial",   from: "#18181B", via: "#52525B", to: "#8B5CF6" },
  { id: "img-6", title: "Bioluminescent forest",        style: "Fantasy",     from: "#06B6D4", via: "#10B981", to: "#8B5CF6" },
  { id: "img-7", title: "Abstract liquid chrome",       style: "3D Render",   from: "#3B82F6", via: "#06B6D4", to: "#A78BFA" },
  { id: "img-8", title: "Sun-soaked vaporwave city",    style: "Vaporwave",   from: "#F472B6", via: "#FB923C", to: "#8B5CF6" },
];

export const MOCK_VIDEOS = [
  { id: "vid-1", title: "Astronaut dancing on Mars", style: "Cinematic", duration: "0:08", from: "#8B5CF6", via: "#EC4899", to: "#F59E0B" },
  { id: "vid-2", title: "Lo-fi girl studying, 4k",   style: "Anime",     duration: "0:12", from: "#60A5FA", via: "#A78BFA", to: "#F472B6" },
  { id: "vid-3", title: "Underwater supercut",      style: "Nature",    duration: "0:06", from: "#06B6D4", via: "#3B82F6", to: "#8B5CF6" },
  { id: "vid-4", title: "Street style runway",     style: "Fashion",   duration: "0:10", from: "#EC4899", via: "#8B5CF6", to: "#06B6D4" },
];

export const MOCK_STYLES = [
  "Photoreal", "Cinematic", "Anime", "Cyberpunk", "Dreamy", "Retro", "3D Render",
  "Editorial", "Surreal", "Vaporwave", "Fantasy", "Minimal",
];

export const IMAGE_RESOLUTIONS = [
  { id: "1:1",  label: "Square · 1:1"    },
  { id: "3:4",  label: "Portrait · 3:4"  },
  { id: "4:3",  label: "Landscape · 4:3" },
  { id: "16:9", label: "Widescreen · 16:9" },
  { id: "9:16", label: "Vertical · 9:16" },
];

export const VIDEO_LENGTHS = [
  { id: "4s",  label: "4 seconds"  },
  { id: "6s",  label: "6 seconds"  },
  { id: "8s",  label: "8 seconds"  },
  { id: "12s", label: "12 seconds" },
];

export const gradientImage = svgGradient;
