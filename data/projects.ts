export type ProjectCategory = "Graphics" | "AI & Data" | "Systems" | "Games";

export type ProjectLink = {
  label: string;
  href: string;
  kind?: "code" | "demo" | "renders";
};

export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "video";
      src: string;
      poster?: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "embed";
      src: string;
      title: string;
      caption?: string;
    };

export type ProjectSection = {
  title: string;
  body?: string[];
  bullets?: string[];
  code?: { language: string; content: string };
};

export type ProjectResult = {
  value: string;
  label: string;
  note?: string;
};

export type ProjectCover =
  | { type: "image"; src: string; alt: string }
  | { type: "generated"; variant: "vector" | "bits"; label?: string };

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  dates: string;
  year: string;
  category: ProjectCategory;
  ai: boolean;
  team?: boolean;
  tech: string[];
  links: ProjectLink[];
  cover: ProjectCover;
  media: ProjectMedia[];
  sections: ProjectSection[];
  results?: ProjectResult[];
};

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Games",
  "Graphics",
  "AI & Data",
  "Systems",
];

export const projects: Project[] = [
  {
    slug: "slowgold",
    title: "SlowGold",
    subtitle:
      "A time-bending 2D action-platformer built for GMTK Game Jam 2026.",
    summary:
      "A six-person jam entry where time is the weapon and enemies are the ammunition: slow the room, freeze a target, grab it, and slingshot it into hazards or other enemies.",
    dates: "Jul 2026",
    year: "2026",
    category: "Games",
    ai: true,
    team: true,
    tech: ["Godot 4.7", "GDScript", "HTML5", "Game Design"],
    links: [
      {
        label: "Play in browser",
        href: "https://evilcultist.itch.io/slowgold",
        kind: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/ka1rav6/gmtk-26",
        kind: "code",
      },
      {
        label: "GMTK 2026 entry",
        href: "https://itch.io/jam/gmtk-jam-2026/rate/4829640",
      },
    ],
    cover: {
      type: "image",
      src: "/projects/slowgold/cover.webp",
      alt: "SlowGold key art for the GMTK Game Jam 2026 entry",
    },
    media: [
      {
        type: "image",
        src: "/projects/slowgold/screenshot-01.webp",
        alt: "SlowGold gameplay screenshot from the GMTK 2026 jam build",
        caption: "Gameplay from the jam build",
      },
      {
        type: "image",
        src: "/projects/slowgold/screenshot-02.webp",
        alt: "SlowGold level layout with platforms and hazards",
        caption: "Platforms, hazards, and vertical routes",
      },
      {
        type: "image",
        src: "/projects/slowgold/screenshot-03.webp",
        alt: "SlowGold combat encounter with enemies and environment art",
        caption: "An enemy encounter in the hand-drawn world",
      },
      {
        type: "image",
        src: "/projects/slowgold/screenshot-04.webp",
        alt: "Later SlowGold level with a dense platforming section",
        caption: "A later level from the jam build",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "SlowGold is a 2D action-platformer built with a six-person team for GMTK Game Jam 2026. The hook is simple: time is a resource, and every enemy is potential ammunition.",
          "You move, wall-jump, and fight through 13 levels, but the interesting choices come from Power Mode. Activating it drops the whole room to 10% speed, then lets you mark enemies for a countdown, grab them, and slingshot them into hazards or each other.",
        ],
      },
      {
        title: "Time as a resource",
        bullets: [
          "Power Mode slows selectable enemies, bullets, platforms, and saws to 10% while draining Elixir; Elixir regenerates when the mode is off.",
          "Left-clicking an enemy in Power Mode freezes it on a countdown. Frozen enemies can be right-click-dragged and released as a slingshot projectile.",
          "The grab key picks up the nearest enemy so it can be carried and released independently of the time-slow throw.",
          "Laser enemies can be turned against the rest of the room, and every level runs against a 100-second clock.",
        ],
      },
      {
        title: "Enemies and level systems",
        bullets: [
          "Five enemy archetypes: basic melee, gunner, sniper, laser, and long laser. Crates are grabbable objects that can be thrown.",
          "Thirteen playable levels mix static and moving platforms, selectable platforms, locked portals, saws, killzones, spawners, and destroyable geometry.",
          "Enemies inherit from a shared generic_enemy.gd base class and stay dormant until the player enters an activation area.",
          "Platform, saw, and enemy motion is driven in code; the HUD, level timer, and portal requirements are shared across levels.",
        ],
      },
      {
        title: "Architecture",
        bullets: [
          "Godot 4.7 with GDScript, using a mobile renderer and pixel-snapped 2D rendering for the hand-drawn art.",
          "A Global autoload singleton owns power mode, elixir, score, kill count, level transitions, and the timer.",
          "Physics layers separate the player, world, bullets, enemies, killzones, and pass-through platforms.",
          "The same project exports to HTML5 for the browser build and Windows for download.",
        ],
      },
      {
        title: "Jam build",
        body: [
          "The game was made for GMTK Game Jam 2026 and submitted by a six-person team in the final hours. The build includes a start menu, level select, how-to-play overlay, options, pause and death screens, and a browser export.",
          "It is a prototype rather than a polished release, but the loop is complete: each level asks you to read a room, spend Elixir at the right moment, and turn the enemies' own hazards against them.",
        ],
      },
    ],
    results: [
      { value: "6", label: "person team" },
      { value: "13", label: "playable levels" },
      { value: "10%", label: "time scale" },
      { value: "HTML5", label: "browser build" },
    ],
  },
  {
    slug: "procedural-noise-textures",
    title: "Procedural Noise & Textures",
    subtitle:
      "Real-time Perlin noise, fBm materials, terrain, and a spectral analysis harness.",
    summary:
      "A real-time OpenGL implementation of Ken Perlin's noise pipeline: value, Perlin, and simplex noise with fBm/turbulence materials, displaced terrain, bump mapping, and an experiment harness that measures spectral behaviour and render cost.",
    dates: "Monsoon 2026",
    year: "2026",
    category: "Graphics",
    ai: false,
    team: true,
    tech: ["OpenGL 3.3", "C++", "GLSL", "GLFW", "GLM", "Dear ImGui"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/karanveer24294/CG-Project",
        kind: "code",
      },
    ],
    cover: {
      type: "image",
      src: "/projects/procedural-noise-textures/demo1.png",
      alt: "Material gallery demo showing procedural marble, wood, cloud, and stone materials",
    },
    media: [
      {
        type: "image",
        src: "/projects/procedural-noise-textures/demo1.png",
        alt: "Material gallery with marble, wood, cloud spheres, a stone cube, and a brick wall",
        caption: "Demo 1: material gallery (marble, wood, cloud, stone, brick)",
      },
      {
        type: "image",
        src: "/projects/procedural-noise-textures/demo2.png",
        alt: "Procedural fBm terrain with height colouring and atmospheric fog",
        caption: "Demo 2: fBm terrain with height/slope colouring and fog",
      },
      {
        type: "image",
        src: "/projects/procedural-noise-textures/demo3.png",
        alt: "Noise laboratory view showing a procedural noise field",
        caption: "Demo 3: noise laboratory (base noise, fBm, turbulence, warp)",
      },
      {
        type: "image",
        src: "/projects/procedural-noise-textures/demo4.png",
        alt: "Bump-mapped object lit with procedural noise perturbation",
        caption: "Demo 4: bump mapping and animated perturbed normals",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "A course project for Computer Graphics (Monsoon 2026), built with Karanveer Singh. The goal was to implement Ken Perlin's An Image Synthesizer pipeline in real time, then push it past the paper with terrain, bump mapping, domain warping, and a measurement harness.",
          "All material and terrain textures are computed in fragment and vertex shaders from object-space coordinates. Only mesh positions, normals, and UVs are uploaded to the GPU.",
        ],
      },
      {
        title: "Noise core",
        bullets: [
          "Integer-hash value noise and gradient (Perlin) noise in 2D and 3D, with the original cubic fade (3t^2 - 2t^3) and Perlin's improved quintic fade (6t^5 - 15t^4 + 10t^3).",
          "Hash-based simplex noise in 2D and 3D, with no permutation table.",
          "fBm (sum p^i n(2^i x)) and turbulence (sum p^i |n(2^i x)|), with adjustable octave count, persistence, and lacunarity.",
          "Domain warping f(p + w(p)) and finite-difference fBm gradients for bump mapping.",
        ],
      },
      {
        title: "Demos",
        bullets: [
          "Material gallery: marble, wood, and cloud materials on spheres, a stone cube with noise-driven bump mapping, and a brick wall using a brick_texture() material. Time animates the cloud surface.",
          "fBm terrain: displaced grid mesh, finite-difference normals, height and slope colouring (water, sand, grass, rock, snow), directional lighting, and atmospheric fog.",
          "Noise laboratory: full-screen view of raw base noise, fBm, turbulence, domain-warped fBm, fBm gradient magnitude, or a colour ramp.",
          "Bump mapping / animation: a single object with adjustable bump strength and a perturbed-normal debug view.",
        ],
      },
      {
        title: "Experiment harness",
        body: [
          "A controlled fBm test image is rendered into an offscreen framebuffer while the harness sweeps base noise type (value, Perlin, simplex), octave count (N = 1..12), persistence, base frequency, and fade curve.",
          "For every configuration it records GPU time with OpenGL timer queries, exports a binary PPM image, and computes RMSE against the 12-octave reference. Results are written to measurements.csv.",
        ],
        code: {
          language: "bash",
          content: `./Project --experiment experiments/run \\
  --resolution 512 --frames 20 --warmup 3 \\
  --types 0,1,2 --persistences 0.3,0.5,0.7 \\
  --frequencies 2,4,8 --fades 0,1`,
        },
      },
      {
        title: "Analysis tool",
        body: [
          "noise_analysis is a standalone C++ tool with no OpenGL dependency. It performs a 2D FFT with a Hann window, computes radially and angularly averaged power spectra, fits a log-log slope to the radial spectrum, and writes spectra.csv.",
          "It can also compare any pair of same-sized PPM images with RMSE, which makes the octave-convergence and noise-type comparisons reproducible outside the viewer.",
        ],
      },
    ],
    results: [
      { value: "3", label: "noise bases", note: "value, Perlin, simplex" },
      { value: "4", label: "real-time demos" },
      { value: "1..12", label: "fBm octave sweep" },
      { value: "2D FFT", label: "spectral analysis" },
    ],
  },
  {
    slug: "vulkan-engine",
    title: "Vulkan Engine",
    subtitle: "A Blinn-Phong renderer built on a from-scratch Vulkan engine.",
    summary:
      "A C++ renderer on Vulkan 1.4 that loads glTF assets, uses dynamic rendering and synchronization2, and exposes camera, lighting, and debug controls through Dear ImGui.",
    dates: "Jan 2026 - present",
    year: "2026",
    category: "Graphics",
    ai: false,
    tech: ["Vulkan 1.4", "C++", "VkBootstrap", "VMA", "fastgltf", "Dear ImGui"],
    links: [
      { label: "GitHub", href: "https://github.com/EvilCultist/vkguide-cpp", kind: "code" },
    ],
    cover: {
      type: "image",
      src: "/projects/vulkan-engine/complex-scene-2.webp",
      alt: "Complex glTF scene rendered in the Vulkan engine",
    },
    media: [
      {
        type: "image",
        src: "/projects/vulkan-engine/complex-scene-2.webp",
        alt: "Complex glTF scene rendered in the Vulkan engine",
        caption: "Complex scene rendered in the engine",
      },
      {
        type: "image",
        src: "/projects/vulkan-engine/complex-scene.webp",
        alt: "Another complex scene rendered in the Vulkan engine",
        caption: "Another scene view",
      },
      {
        type: "image",
        src: "/projects/vulkan-engine/suzanne-in-space.webp",
        alt: "Suzanne model rendered in space in the Vulkan engine",
        caption: "Suzanne in space",
      },
      {
        type: "image",
        src: "/projects/vulkan-engine/10000-cubes-top-view.webp",
        alt: "Top-down view of 10,000 cubes rendered in the Vulkan engine",
        caption: "10,000 cubes, top-down view",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "I built this engine to learn Vulkan by owning the whole frame instead of hiding it behind a rendering abstraction. The result is a compact Blinn-Phong renderer with a real asset path, a compute background pass, and an ImGui layer for editing the scene at runtime.",
          "The codebase is deliberately explicit about synchronization, descriptor allocation, image layout transitions, and frame pacing. Those are the parts that are easy to hand-wave and hard to debug later.",
        ],
      },
      {
        title: "Engine architecture",
        bullets: [
          "Instance, physical device, logical device, and swapchain are created with VkBootstrap. Vulkan 1.3 features enable dynamic rendering and synchronization2.",
          "VMA owns device-local and host-visible allocations. Buffers and images are wrapped in small helpers and released through a deletion queue.",
          "Three frames in flight, per-frame descriptor pools, timeline semaphores, and a dedicated immediate-submit command buffer for uploads.",
          "A growable descriptor allocator with separate global-scene, material, and single-image layouts keeps descriptor writes predictable.",
          "A pipeline builder covers the mesh, transparent, and compute pipelines; shaders are compiled to SPIR-V and loaded at runtime.",
        ],
      },
      {
        title: "Asset and scene pipeline",
        body: [
          "fastgltf loads glTF and GLB files, including positions, normals, UVs, vertex colors, indices, and material factors. stb_image decodes textures and the engine generates mipmaps on the GPU.",
          "Scenes are represented as Node and MeshNode trees. Each frame they are traversed into a flat draw context, which keeps the render pass independent of the scene graph.",
        ],
      },
      {
        title: "Rendering",
        bullets: [
          "A compute shader writes the gradient/sky background into an offscreen image before the mesh pass.",
          "The main pass uses dynamic rendering with explicit color and depth attachments, then draws opaque surfaces with per-frame scene data and per-object push constants.",
          "Materials use metallic-roughness factors with a directional sunlight term, ambient fill, and Blinn-Phong specular.",
          "ImGui exposes camera state, field of view, lighting, and debug controls while the engine is running.",
        ],
      },
      {
        title: "Next steps",
        bullets: [
          "Shadow maps and clustered lighting.",
          "glTF animation and a more complete material graph.",
          "GPU-driven culling and indirect draws.",
          "Move uploads to a dedicated copy queue and tighten the frame graph.",
        ],
      },
    ],
    results: [
      { value: "3", label: "frames in flight" },
      { value: "1.3", label: "Vulkan feature level", note: "dynamic rendering + sync2" },
      { value: "1700x900", label: "default render extent" },
    ],
  },
  {
    slug: "urban-path-tracer",
    title: "Urban Scene with Multi-Bounce Path Tracing",
    subtitle: "An infinite procedural city, rendered with a physically based path tracer.",
    summary:
      "A ShaderToy path tracer with a fully procedural SDF city, 5-bounce global illumination, volumetric fog, clouds, and a set of optimizations that made the scene roughly 10x faster.",
    dates: "May 2026 - Jun 2026",
    year: "2026",
    category: "Graphics",
    ai: false,
    tech: ["GLSL", "ShaderToy", "PBR", "Path Tracing", "SDFs"],
    links: [
      { label: "ShaderToy", href: "https://www.shadertoy.com/view/NXs3Rs", kind: "demo" },
      {
        label: "Renders",
        href: "https://drive.google.com/drive/folders/12xMAO9ZDRAmDAxcAt9Twc63gsxyTal6v",
        kind: "renders",
      },
    ],
    cover: {
      type: "image",
      src: "/projects/urban-path-tracer/scene-1.webp",
      alt: "Procedural urban scene rendered with multi-bounce path tracing",
    },
    media: [
      {
        type: "image",
        src: "/projects/urban-path-tracer/scene-1.webp",
        alt: "Urban path-traced scene with buildings, trees, and soft daylight",
        caption: "City, terrain, and canopy in the path tracer",
      },
      {
        type: "image",
        src: "/projects/urban-path-tracer/scene-0.webp",
        alt: "Path-traced procedural urban scene, alternate view",
        caption: "Alternate view of the procedural city",
      },
      {
        type: "image",
        src: "/projects/urban-path-tracer/scene-2.webp",
        alt: "Path-traced urban scene showing fog and distant geometry",
        caption: "Volumetric fog and distance falloff",
      },
      {
        type: "image",
        src: "/projects/urban-path-tracer/scene-3.webp",
        alt: "High-sample path-traced render of the procedural city",
        caption: "Longer render with accumulated samples",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "The scene is a single procedural world: terrain, forests, bridges, and an infinite city generated from stochastic cell-based instancing. There are no imported meshes or baked textures. Every surface comes from an SDF.",
          "On top of that world sits a physically based path tracer with five bounces of global illumination, GGX importance sampling, Russian roulette, refraction, volumetric fog, cloud rendering, and soft shadows.",
        ],
      },
      {
        title: "Procedural world",
        bullets: [
          "SDF terrain with forests, bridges, and an endlessly repeating city grid.",
          "Stochastic cell-based instancing keeps the city varied without storing a scene graph.",
          "Hierarchical SDF levels of detail and bounding-volume culling skip expensive distance evaluations.",
          "Adaptive canopy detail and early-out ray marching keep the forest cheap at a distance.",
        ],
      },
      {
        title: "Path tracing",
        bullets: [
          "Five-bounce global illumination with cosine-weighted diffuse and GGX importance sampling.",
          "Russian roulette termination for long paths and refraction for glass-like surfaces.",
          "Volumetric fog, procedural clouds, and soft shadows evaluated inside the march.",
          "Temporal accumulation denoising for still frames and a cleaner preview.",
          "Selective city-cell evaluation so only cells that can affect the current ray are visited.",
        ],
      },
      {
        title: "Performance",
        body: [
          "The optimizations together produced roughly a 10x framerate increase over the baseline. The final scene runs at about 11 FPS at 640x360 on an RTX 4050 with 100 steps, a 400-unit maximum distance, and a 0.005 surface-distance threshold.",
          "It was entered into the HPG Student Competition 2026.",
        ],
      },
    ],
    results: [
      { value: "5", label: "GI bounces" },
      { value: "11 FPS", label: "at 640x360", note: "RTX 4050" },
      { value: "10x", label: "faster than baseline" },
      { value: "100", label: "march steps", note: "400-unit max distance" },
    ],
  },
  {
    slug: "semantic-paper-search",
    title: "Semantic Research Paper Search",
    subtitle: "A MariaDB research platform with 1024-dimensional vector search.",
    summary:
      "An academic research platform that stores paper, domain, user, query, and job embeddings in MariaDB and retrieves conceptually related results with cosine distance instead of keyword matching.",
    dates: "Jan 2026 - Apr 2026",
    year: "2026",
    category: "AI & Data",
    ai: true,
    team: true,
    tech: ["MariaDB 12", "Python", "Ollama", "SQL", "Vector Search"],
    links: [
      { label: "GitHub", href: "https://github.com/EvilCultist/RA", kind: "code" },
    ],
    cover: { type: "generated", variant: "vector", label: "1024-d" },
    media: [],
    sections: [
      {
        title: "Overview",
        body: [
          "The project explores what a research paper search engine looks like when the database itself understands similarity. Instead of matching tokens, it stores dense embeddings and asks MariaDB for the closest vectors.",
          "The schema covers papers, authors, institutions, venues, domains, job postings, searches, and the relationship tables between them. Papers, domains, users, queries, and jobs all carry a VECTOR(1024) embedding.",
        ],
      },
      {
        title: "Data model",
        bullets: [
          "MariaDB 12 with native vector support and VECTOR(1024) columns.",
          "Entity tables for papers, domains, users, queries, and job postings.",
          "Relationship tables for authorship, publication, affiliation, interests, and search results.",
          "Referential integrity through foreign keys across the whole schema.",
        ],
      },
      {
        title: "Semantic search",
        body: [
          "Text is embedded with Ollama's mxbai-embed-large model, producing 1024-dimensional vectors. Search ranks papers by cosine distance against the query embedding, which surfaces conceptually related work even when the wording is different.",
          "A Python layer generates embeddings and populates the database; MariaDB does the similarity ranking at query time.",
        ],
        code: {
          language: "sql",
          content: `SELECT p.title, p.abstract,
       COSINE_DISTANCE(p.semantic_embedding,
           VEC_FromText('[query_vector]')) AS similarity
FROM Research_Paper p
ORDER BY similarity
LIMIT 10;`,
        },
      },
      {
        title: "Stack",
        bullets: [
          "MariaDB 12 with built-in vector functions.",
          "Python scripts for scraping, generation, and embedding updates.",
          "Ollama + mxbai-embed-large for 1024-dimensional text embeddings.",
          "SQL for schema, population, indexing, and verification.",
        ],
      },
    ],
    results: [
      { value: "1024", label: "embedding dimensions" },
      { value: "5", label: "embedded entity tables" },
      { value: "1", label: "cosine-distance query", note: "instead of keyword matching" },
    ],
  },
  {
    slug: "3d-modelling-software",
    title: "3D Modelling Software",
    subtitle: "A Teddy-inspired tool that turns stacked 2D cross-sections into 3D meshes.",
    summary:
      "An experimental OpenGL modelling tool: draw freeform cross-sections, arrange them along Z, generate a closed triangulated mesh with Phong shading, and export it as OBJ.",
    dates: "Mar 2025 - Apr 2025",
    year: "2025",
    category: "Graphics",
    ai: false,
    tech: ["OpenGL ES 3.0", "C++", "Dear ImGui", "GLFW", "GLM"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/EvilCultist/3dModelEditor-OpenGL",
        kind: "code",
      },
    ],
    cover: {
      type: "image",
      src: "/projects/3d-modelling-software/arrow.webp",
      alt: "Arrow model created in the cross-section 3D modelling tool",
    },
    media: [
      {
        type: "image",
        src: "/projects/3d-modelling-software/arrow.webp",
        alt: "Arrow-shaped model generated from cross-sections",
        caption: "Arrow model generated from stacked cross-sections",
      },
      {
        type: "image",
        src: "/projects/3d-modelling-software/star-square.webp",
        alt: "Model transitioning between a star and a square cross-section",
        caption: "Star-to-square transition",
      },
      {
        type: "image",
        src: "/projects/3d-modelling-software/ketchup-bottle.webp",
        alt: "Ketchup bottle model in the in-app 3D view",
        caption: "Ketchup bottle model in the in-app view",
      },
      {
        type: "image",
        src: "/projects/3d-modelling-software/blender.webp",
        alt: "The same model imported into Blender for better lighting",
        caption: "The exported model in Blender",
      },
      {
        type: "image",
        src: "/projects/3d-modelling-software/export-obj.webp",
        alt: "OBJ export dialog",
        caption: "OBJ export dialog",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "The tool is a sketch-based modelling experiment inspired by Teddy. You draw a closed 2D shape, save it as a cross-section, and move on to the next one. The app then resamples every frame to a common point count, sorts the frames along Z, and connects them into a surface.",
          "It is intentionally small: one interaction model, a direct view of the result, and an export path into Blender.",
        ],
      },
      {
        title: "How it works",
        bullets: [
          "Draw a closed freeform shape and save it onto a stack of keyframes.",
          "Resample every cross-section to a uniform point count and build point correspondence between adjacent frames.",
          "Connect the rings into a triangulated surface and cap the top and bottom.",
          "Render with Phong shading and an overhead light.",
          "Export positions, normals, and triangular faces as an OBJ file.",
        ],
      },
      {
        title: "Interface details",
        bullets: [
          "The previous frame appears as a faint ghost overlay while drawing the next one.",
          "Each keyframe has a Z slider for adjusting spacing along the extrusion axis.",
          "Drag to orbit, scroll to zoom, and switch between edit and view mode.",
          "Runs on an OpenGL ES 3.0 context with GLFW and Dear ImGui.",
        ],
      },
      {
        title: "Build",
        code: {
          language: "bash",
          content: `mkdir build && cd build
cmake .. && make
# or
./run.sh`,
        },
      },
    ],
    results: [
      { value: "OBJ", label: "export format" },
      { value: "ES 3.0", label: "OpenGL profile" },
      { value: "5", label: "reference models" },
    ],
  },
  {
    slug: "ue5-animation-practical",
    title: "UE5 Animation Practical",
    subtitle:
      "A real-time scene built in two hours for an animation course end-semester practical.",
    summary:
      "A two-hour Unreal Engine 5 practical: a landscape scene assembled with PCG foliage, Niagara particles, Mixamo animations, Fab assets, and post-process colour correction.",
    dates: "2025",
    year: "2025",
    category: "Graphics",
    ai: false,
    tech: ["Unreal Engine 5", "Niagara", "PCG", "Landscape", "Mixamo"],
    links: [
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/1gCwJ3xiy1z_K_O9CSTNdmoMc09JFA78m/view?usp=sharing",
        kind: "demo",
      },
    ],
    cover: {
      type: "image",
      src: "/projects/ue5-animation-practical/poster.jpg",
      alt: "Poster frame from the Unreal Engine 5 animation practical scene",
    },
    media: [
      {
        type: "embed",
        src: "https://drive.google.com/file/d/1gCwJ3xiy1z_K_O9CSTNdmoMc09JFA78m/preview",
        title: "UE5 Animation Practical demo video",
        caption: "End-semester practical submission (2-hour build)",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "This scene was my submission for an animation course end-semester practical exam, built in two hours. The constraint was speed: assemble a readable, animated real-time scene using the Unreal Engine tools available in the editor.",
          "The result combines procedural foliage, particle effects, a sculpted landscape, character animation, and a final colour pass.",
        ],
      },
      {
        title: "Scene breakdown",
        bullets: [
          "PCG (Procedural Content Generation) for foliage placement across the landscape.",
          "Niagara for the hanging particles and mana effect.",
          "Landscape editor for terrain sculpting and scene layout.",
          "Post-process volume for colour correction and final look.",
          "Mixamo animations and Fab assets for character motion and scene dressing.",
        ],
      },
    ],
    results: [
      { value: "2 hrs", label: "build time" },
      { value: "UE5", label: "engine" },
      { value: "PCG + Niagara", label: "procedural systems" },
    ],
  },
  {
    slug: "patient-intake-agent",
    title: "Hospital Patient Intake Agent",
    subtitle: "A multimodal intake flow with embeddings, symptom matching, and email dispatch.",
    summary:
      "A full-stack patient intake system that accepts text and audio, filters input through embeddings, maps free-form multilingual descriptions to a canonical symptom list, and emails the completed form to a physician.",
    dates: "Jan 2025 - Apr 2025",
    year: "2025",
    category: "AI & Data",
    ai: true,
    team: true,
    tech: ["Zig", "JavaScript", "HTML/CSS", "PostgreSQL", "Ollama"],
    links: [
      { label: "GitHub", href: "https://github.com/EvilCultist/fakePA", kind: "code" },
    ],
    cover: {
      type: "image",
      src: "/projects/patient-intake-agent/poster.webp",
      alt: "Patient intake app demo video poster",
    },
    media: [
      {
        type: "video",
        src: "/projects/patient-intake-agent/intake-demo.mp4",
        poster: "/projects/patient-intake-agent/poster.webp",
        alt: "Screen recording of the patient intake application",
        caption: "Patient intake walkthrough",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "The intake agent is built around a simple constraint: patients should be able to describe symptoms in their own words, in their own language, without learning a form. The system turns that free-form input into structured data a clinician can act on.",
          "It accepts text and audio, uses embeddings to filter unsafe or irrelevant input, matches the description against a canonical symptom vocabulary, and sends the completed intake form to the treating physician by email.",
        ],
      },
      {
        title: "Intake pipeline",
        bullets: [
          "Multimodal ingestion: typed text and audio input, with text-to-speech output for the assistant.",
          "Embedding pass with mxbai-embed-large, followed by similarity filtering before extraction.",
          "Free-form multilingual symptom descriptions matched to a constrained canonical symptom list.",
          "Structured intake form assembled in the Zig backend and dispatched by email.",
          "JavaScript frontend with separate login, chatbot, doctor dashboard, and terms pages.",
        ],
      },
      {
        title: "Stack",
        bullets: [
          "Zig backend and HTTP server.",
          "PostgreSQL for the intake data.",
          "Ollama with embedding and language models.",
          "Vanilla JavaScript, HTML, and CSS for the interface.",
        ],
      },
      {
        title: "Demo",
        body: [
          "The recording below shows the intake flow end to end. It is the best view of the UI because the project was built as a server-backed app and is not deployed as a public demo.",
        ],
      },
    ],
    results: [
      { value: "Text + audio", label: "input modes" },
      { value: "1024-d", label: "semantic filtering" },
      { value: "Zig", label: "backend" },
      { value: "Email", label: "physician handoff" },
    ],
  },
  {
    slug: "rv32i-assembler",
    title: "RV32I Assembler and Simulator",
    subtitle: "A two-stage assembler and simulator for the RISC-V RV32I instruction set.",
    summary:
      "A Python assembler that encodes R, I, S, B, and J-type RV32I instructions into 32-bit machine code, resolves register ABI names, and simulates execution to verify register and memory state.",
    dates: "Jan 2025 - Feb 2025",
    year: "2025",
    category: "Systems",
    ai: false,
    team: true,
    tech: ["Python", "RISC-V Assembly", "Computer Organization"],
    links: [
      { label: "GitHub", href: "https://github.com/EvilCultist/rv32iAssembler", kind: "code" },
    ],
    cover: { type: "generated", variant: "bits", label: "RV32I" },
    media: [],
    sections: [
      {
        title: "Overview",
        body: [
          "The project is a small but complete path from assembly source to executable machine code. It parses labels and instructions, resolves register ABI names, emits 32-bit encodings for the RV32I formats, and then simulates the program to check the result.",
          "The instruction set covered includes add, sub, slt, srl, or, and, lw, addi, jalr, sw, beq, bne, blt, and jal.",
        ],
      },
      {
        title: "Encoding",
        bullets: [
          "R-type: opcode, funct3, and funct7 fields for register-register operations.",
          "I-type: immediate, source register, funct3, and destination register.",
          "S-type: split immediate fields for stores.",
          "B-type: shifted branch offset split across the instruction.",
          "J-type: shifted jump offset for jal.",
        ],
      },
      {
        title: "Register names",
        body: [
          "The assembler resolves the standard ABI names (zero, ra, sp, t0-t2, s0/fp, s1, and the rest) before encoding, so source files can use readable register names instead of raw numbers.",
        ],
      },
      {
        title: "Example",
        body: ["Input program:"],
        code: {
          language: "asm",
          content: `loop: beq ra, sp, 0
sub ra, ra, sp
jal zero, loop
beq x0, x0, 0`,
        },
      },
      {
        title: "Machine code",
        code: {
          language: "text",
          content: `00000000001000001000000001100011
01000000001000001000000010110011
11111111000111111111000001101111
00000000000000000000000001100011`,
        },
      },
    ],
    results: [
      { value: "5", label: "instruction formats" },
      { value: "32-bit", label: "machine code" },
      { value: "ABI", label: "register resolution" },
    ],
  },
  {
    slug: "zigwasm",
    title: "ZigWasm",
    subtitle: "Compiling Zig to WebAssembly and rendering a checkerboard in the browser.",
    summary:
      "A sandbox for wasm32-freestanding Zig modules: a shared WebAssembly memory, a minimal JS bridge, and a checkerboard pixel renderer that animates on an HTML5 canvas.",
    dates: "Feb 2025 - Apr 2025",
    year: "2025",
    category: "Systems",
    ai: false,
    tech: ["Zig", "WebAssembly", "JavaScript", "Canvas"],
    links: [
      { label: "GitHub", href: "https://github.com/EvilCultist/zig-wasm", kind: "code" },
    ],
    cover: {
      type: "image",
      src: "/projects/zigwasm/checkerboard.png",
      alt: "Checkerboard rendered by the Zig WebAssembly module",
    },
    media: [
      {
        type: "image",
        src: "/projects/zigwasm/checkerboard.png",
        alt: "Checkerboard rendered by the Zig WebAssembly module",
        caption: "The actual checkerboard output, captured from the wasm module",
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "ZigWasm is a small experiment in shipping Zig to the browser without a framework. Two modules are compiled to wasm32-freestanding: a minimal bridge that proves the JS/Wasm boundary works, and a checkerboard renderer that writes pixels into shared memory.",
          "A native HTTP server written in Zig serves the static files and the .wasm binaries.",
        ],
      },
      {
        title: "Runtime",
        bullets: [
          "Shared WebAssembly.Memory imported by both modules.",
          "JavaScript bridge calls exported Zig functions and reads pixel data.",
          "Canvas rendering through ImageData and putImageData.",
          "The checkerboard cycles colors every 250ms.",
          "The HTTP server is built with zap.",
        ],
      },
      {
        title: "Build",
        code: {
          language: "bash",
          content: `# Zig 0.14.x
zig build
zig build run
# open http://localhost:3000`,
        },
      },
    ],
    results: [
      { value: "2", label: "Wasm modules" },
      { value: "32x32", label: "checkerboard grid" },
      { value: "250ms", label: "color cycle" },
    ],
  },
];

export const projectFlows: Record<string, string[]> = {
  slowgold: [
    "move + wall-jump",
    "activate Power Mode",
    "freeze / grab",
    "slingshot throw",
    "portal clear",
  ],
  "procedural-noise-textures": [
    "noise primitives",
    "fBm / turbulence / warp",
    "material + terrain shaders",
    "experiment sweep",
    "FFT / RMSE analysis",
  ],
  "vulkan-engine": [
    "glTF + textures",
    "staged GPU upload",
    "scene graph",
    "dynamic render pass",
    "ImGui controls",
  ],
  "urban-path-tracer": [
    "procedural SDF city",
    "LOD + cell culling",
    "5-bounce path tracer",
    "temporal accumulation",
  ],
  "semantic-paper-search": [
    "paper text",
    "mxbai embeddings",
    "MariaDB VECTOR(1024)",
    "cosine ranking",
  ],
  "3d-modelling-software": [
    "2D strokes",
    "resample rings",
    "point correspondence",
    "triangulate + cap",
    "OBJ export",
  ],
  "patient-intake-agent": [
    "text + audio",
    "embedding filter",
    "symptom matching",
    "structured intake",
    "email to physician",
  ],
  "rv32i-assembler": [
    "assembly + labels",
    "two-pass parse",
    "32-bit encoding",
    "simulate + verify",
  ],
  zigwasm: ["Zig source", "wasm32-freestanding", "shared memory", "canvas"],
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
