// Resume content. Project copy lives in data/projects.ts.

export type Link = { label: string; href: string };

export type Entry = {
  title: string;
  /** Short line under the title, e.g. a guide or a role. */
  subtitle?: string;
  tech?: string[];
  dates: string;
  /** Paragraph form. */
  summary?: string;
  /** Bullet form. */
  bullets?: string[];
  links?: Link[];
};

export const resume = {
  name: "Keshav Singh",
  tagline: "I build real-time renderers, shaders, and path tracers.",
  intro:
    "B.Tech student in Computer Science and AI at IIIT Delhi. I work on Vulkan engines, procedural scenes, and graphics research.",
  email: "keshav24300@iiitd.ac.in",
  phone: "9990099242", // not rendered by default
  links: {
    github: "https://github.com/EvilCultist",
    linkedin: "https://www.linkedin.com/in/keshav-singh-743878333/",
  },

  education: {
    school: "Indraprastha Institute of Information Technology, Delhi",
    degree: "B.Tech Computer Science and Artificial Intelligence",
    gpa: "CGPA 8.07 (till 4th semester)",
    dates: "2024 - 2028",
  },

  /** Schooling before college. Render below `education` if wanted. */
  earlierEducation: [
    {
      school: "DPS RK Puram, Delhi",
      degree: "CBSE Class 12",
      score: "86.8%",
      dates: "2023 - 2024",
    },
  ],

  coursework: [
    "Data Structures & Algorithms",
    "Analysis & Design of Algorithms",
    "Operating Systems",
    "Computer Organization",
    "Statistical Machine Learning",
    "Graph Theory",
  ],

  projects: [
    {
      title: "Vulkan Engine",
      tech: ["Vulkan", "C++", "Dear ImGui", "RenderDoc", "Nvidia Nsight"],
      dates: "Jan 2026 - present",
      summary:
        "Blinn-Phong renderer in C++ on Vulkan 1.4. Loads glTF files with fastgltf, uses dynamic rendering, and has an ImGui interface for interaction and editing. Built from scratch around modern GPU pipeline management and explicit synchronization.",
      links: [{ label: "GitHub", href: "https://github.com/EvilCultist/vkguide-cpp" }],
    },
    {
      title: "Urban Scene with Multi-Bounce Path Tracing",
      tech: ["GLSL", "PBR", "ShaderToy"],
      dates: "May 2026 - Jun 2026",
      bullets: [
        "Built a fully procedural urban environment using SDFs, with terrain, forests, bridges, and an infinite city generated through stochastic cell-based instancing.",
        "Implemented a physically based path tracer with 5-bounce GI, GGX importance sampling, Russian roulette termination, refraction, volumetric fog, cloud rendering, and soft shadows.",
        "Optimized with hierarchical SDF LODs, bounding-volume culling, adaptive canopy detail, early-out ray marching, temporal accumulation denoising, and selective city-cell evaluation: a 10x framerate increase over baseline.",
        "Runs at about 11 FPS at 640 × 360 on an RTX 4050 (100 steps, 400 units max distance, 0.005 surface distance threshold).",
        "Entered into the HPG Student Competition 2026.",
      ],
      links: [
        { label: "ShaderToy", href: "https://www.shadertoy.com/view/NXs3Rs" },
        {
          label: "Renders",
          href: "https://drive.google.com/drive/folders/12xMAO9ZDRAmDAxcAt9Twc63gsxyTal6v",
        },
      ],
    },
    {
      title: "Semantic Research Paper Search Engine",
      tech: ["Python", "MariaDB", "Ollama", "SQL"],
      dates: "Jan 2026 - Apr 2026",
      summary:
        "Semantic search over research papers using 1024-dimensional embeddings and MariaDB vector similarity search, returning conceptually relevant results beyond keyword matching.",
      links: [{ label: "GitHub", href: "https://github.com/EvilCultist/RA" }],
    },
    {
      title: "3D Modelling Software",
      tech: ["OpenGL", "Dear ImGui", "GDB"],
      dates: "Mar 2025 - Apr 2025",
      summary:
        "Experimental 3D modelling tool inspired by Teddy. It creates models by interpolating between cross sections, using resampling and point correspondence. Dear ImGui drives the interface and OpenGL is the graphics API.",
      links: [
        { label: "GitHub", href: "https://github.com/EvilCultist/3dModelEditor-OpenGL" },
      ],
    },
    {
      title: "Hospital Patient Intake Agent",
      tech: ["Zig", "JavaScript", "HTML/CSS", "PostgreSQL", "Ollama"],
      dates: "Jan 2025 - Apr 2025",
      bullets: [
        "Designed a multi-modal ingestion pipeline accepting text and audio input (with TTS output). Input is converted to embeddings with mxbai-embed-large, then similarity search filters unsafe or irrelevant input before structured symptom data is extracted.",
        "Matched multilingual free-form patient descriptions to a canonical symptom list, handling the ambiguity of natural language across languages against a constrained output schema.",
        "Built a full-stack system with a JS frontend and a Zig backend, with automated email dispatch of the completed intake form to the treating physician.",
      ],
      links: [{ label: "GitHub", href: "https://github.com/EvilCultist/fakePA" }],
    },
    {
      title: "RV32I Assembler and Simulator",
      tech: ["Python", "RISC-V Assembly"],
      dates: "Jan 2025 - Feb 2025",
      bullets: [
        "Built a two-stage assembler and simulator for the RV32I instruction set, encoding R, I, S, B, and J-type instructions (add, sub, slt, srl, or, and, lw, addi, jalr, sw, beq, bne, blt, jal) into 32-bit machine code per the RISC-V spec.",
        "Implemented register ABI name resolution (zero, ra, sp, t0-t2, s0/fp, s1) and instruction-specific opcode/funct3/funct7 encoding, then simulated execution to verify correctness against expected register and memory state.",
      ],
      links: [{ label: "GitHub", href: "https://github.com/EvilCultist/rv32iAssembler" }],
    },
    {
      title: "ZigWasm",
      tech: ["Zig", "WebAssembly", "JavaScript"],
      dates: "Feb 2025 - Apr 2025",
      summary:
        "A sandbox for compiling Zig to WebAssembly and running it in the browser. Includes two Zig modules built for wasm32-freestanding: a minimal JS bridge demo and a checkerboard pixel renderer.",
      links: [{ label: "GitHub", href: "https://github.com/EvilCultist/zig-wasm" }],
    },
  ] satisfies Entry[],

  experience: [
    {
      title: "Research Intern, Graphics Research Group, IIITD",
      subtitle: "Guide: Gaurav Rai",
      tech: ["C++", "OpenGL", "Python"],
      dates: "May 2025 - Dec 2025",
      bullets: [
        "Designed and benchmarked rig-based and rig-free pipelines for zero-shot 3D motion transfer from video to sketches, evaluating correspondence and generative approaches across visual consistency and structural coherence metrics.",
        "Implemented and compared multiple animation transfer techniques, with quantitative and qualitative analysis to guide research direction.",
        "Contributed to the research codebases by opening and merging PRs, reproducing prior results, and validating experimental baselines.",
      ],
    },
    {
      title: "Technical Architect, Team Raving Sloth (DD Robocon)",
      tech: ["Docker", "Gazebo", "ROS"],
      dates: "Dec 2025 - Mar 2026",
      bullets: [
        "Led a multidisciplinary team of 1st and 2nd-year students, coordinating task allocation and design; cleared the first stage with a 75% score.",
        "Built and tested robotic systems in ROS/Gazebo; designed and tuned PID controllers for motion control.",
      ],
    },
    {
      title: "Co-Instructor, IEEEXECell Web Dev Series",
      tech: ["React", "JavaScript"],
      dates: "Sep 2025 - Nov 2025",
      bullets: [
        "Delivered a 7-week, hands-on curriculum to 170 participants, taking students from zero web knowledge to building production-ready React applications.",
      ],
    },
    {
      title: "Instructor, IEEE Week: Autorush (IEEEXIGDA)",
      tech: ["MicroPython", "Microcontrollers", "ESP32"],
      dates: "29 Sep 2025",
      bullets: [
        "Sole instructor for 50 students; guided assembly of a Bluetooth HID device using ESP32 and MicroPython, covering security implications of arbitrary USB/HID peripherals (Rubber Ducky, Flipper Zero).",
      ],
    },
  ] satisfies Entry[],

  positions: [
    { role: "Webmaster", org: "IEEE Student Branch IIITD", dates: "Aug 2025 - Jul 2026" },
    { role: "Development Lead", org: "Byld (Software Development Club)", dates: "Aug 2025 - present" },
    { role: "Web-Development Head", org: "Évariste", dates: "Sep 2025 - present" },
    { role: "Club Coordinator", org: "Machaan (Dramatics Club)", dates: "Aug 2025 - Jul 2026" },
  ],

  awards: [
    "Technical Architect, DD Robocon IIITD Team 2026 (Qualified Round 1)",
    "SMMC Qualifier 2025",
    "INOI Qualifier 2022, 2023",
  ],

  skills: [
    { label: "Expertise", items: ["Shader Development", "PBR", "Real-Time Rendering", "Volumetric Rendering"] },
    {
      label: "Languages",
      items: ["C++", "C", "Python", "Go", "Zig", "Rust", "Java", "JavaScript/TypeScript", "SQL", "Bash", "Arm Assembly", "GLSL"],
    },
    {
      label: "Frameworks and Libraries",
      items: [
        "React", "Next.js", "Astro", "Node.js", "Bun", "Three.js",
        "PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "NumPy", "Pandas", "Matplotlib", "Jupyter",
      ],
    },
    {
      label: "Tools and APIs",
      items: [
        "Vulkan", "OpenGL", "Dear ImGui", "RenderDoc", "Git", "Docker",
        "Unreal Engine", "Godot", "Blender", "Krita", "MicroPython", "Arduino",
      ],
    },
  ],

  interests: ["Theatre", "Keyboard"],
};
