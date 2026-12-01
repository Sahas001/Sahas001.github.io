import { Project } from "@/types/projects";

/** Shown large, with screenshots or a diagram. */
export const featuredProjects: Project[] = [
  {
    name: "ReadIT",
    area: "Systems",
    year: "2026",
    role: "Solo",
    description:
      "A discussion forum that lives entirely in your terminal. You SSH in and your public key is your account: no signup, no password, no browser.",
    highlights: [
      "One Go binary. Charm's Wish accepts the SSH connection and starts a Bubble Tea session for each visitor.",
      "PostgreSQL 16 through sqlc, with keyset pagination for feeds and a recursive query for threaded comments.",
      "Everything a user types is stripped of terminal escape sequences before it reaches anyone else's screen.",
    ],
    stack: ["Go", "Wish", "Bubble Tea", "Lip Gloss", "PostgreSQL"],
    githubLink: "https://github.com/Sahas001/readit",
    writeup: {
      href: "https://phasethru.dev/post/building-readit-ssh-terminal-forum",
      label: "Read the write-up",
    },
    shots: [
      {
        src: "/images/readit/hero-landing.png",
        label: "Landing",
        alt: "ReadIT's landing screen in a terminal: an ASCII globe, the ReadIT title and a list of four community boards",
      },
      {
        src: "/images/readit/post-feed.png",
        label: "Feed",
        alt: "A ReadIT board feed listing three posts with vote counts, flairs, authors and comment counts",
      },
      {
        src: "/images/readit/discussion-thread.png",
        label: "Thread",
        alt: "A ReadIT discussion thread with a post and nested replies, each showing its author and score",
      },
      {
        src: "/images/readit/profile.png",
        label: "Profile",
        alt: "A ReadIT user profile showing karma and submission history",
      },
    ],
  },
  {
    name: "AgroGuard",
    area: "Deep learning",
    year: "2024",
    role: "Team of 5",
    description:
      "Upload a photo of a corn, potato, rice or wheat leaf and AgroGuard tells you which disease it has, if any, and how to treat it.",
    highlights: [
      "YOLOv8 image classifier trained on about 10,000 labelled leaf images: ten diseases and pests across four crops, healthy leaves, and an invalid class that rejects photos of anything else. 94.3% top-1 accuracy on held-out test images.",
      "A Flask API in Docker on Render runs the model, turns away low-confidence predictions, and returns symptoms, causes and treatment advice from a curated dataset.",
      "React and TypeScript front end on GitHub Pages: drag, drop or paste a photo, works on phones, and installs as an app.",
    ],
    stack: ["Python", "YOLOv8", "Flask", "Docker", "React", "TypeScript"],
    githubLink: "https://github.com/Sahas001/AgroGuard",
    liveLink: "https://sahas001.github.io/agroguard/",
    shots: [
      {
        src: "/images/agroguard/diagnosis.png",
        label: "Diagnosis",
        alt: "AgroGuard showing a potato leaf diagnosed with late blight at 100% confidence, with treatment steps",
      },
      {
        src: "/images/agroguard/upload.png",
        label: "Upload",
        alt: "AgroGuard's upload screen with a drop zone for a leaf photo and tips for an accurate result",
      },
      {
        src: "/images/agroguard/crops.png",
        label: "Crops",
        alt: "The four supported crops, corn, potato, rice and wheat, with the diseases AgroGuard detects for each",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Simple Container",
    area: "Systems",
    year: "2025",
    role: "Solo",
    description:
      "A tiny container runtime in Go. It runs a command in its own UTS and PID namespaces, chroots into a root filesystem, mounts /proc and drops to an unprivileged user.",
    stack: ["Go", "Linux namespaces"],
    githubLink: "https://github.com/Sahas001/simple-container",
  },
  {
    name: "Service Management System",
    area: "Full stack",
    year: "2024",
    description:
      "Lets service providers add, update and remove their services, and lets customers book them and track their bookings.",
    stack: ["React", "TypeScript", "Go", "PostgreSQL"],
    githubLink: "https://github.com/Sahas001/service-management-system",
  },
  {
    name: "Netflix Clone",
    area: "Front end",
    year: "2024",
    description: "A Netflix-style streaming UI built with React, TypeScript and Tailwind CSS.",
    stack: ["React", "TypeScript", "Tailwind"],
    githubLink: "https://github.com/Sahas001/netflix-clone",
  },
];
