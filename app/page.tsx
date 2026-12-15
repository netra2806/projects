'use client'

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Project } from "@/types/project";
import { NUM_INSTANCES } from "@/components/CylindricalGallery/constants";
import ProjectViewer from "@/components/ProjectViewer";

const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
});

const PROJECTS: Project[] = [
  {
    id: "lily",
    title: "Lily",
    image: "/images/lily.png",
    description:
      "A dreamy botanical scene — pink and yellow lilies blooming against a starry night.",
    link: "https://lilly-dusky.vercel.app",
  },
  {
    id: "cats",
    title: "Cats",
    image: "/images/cats.png",
    description:
      "Two pixel-art cats on a moonlit night — a cozy retro space scene.",
    link: "https://cats-mu-five.vercel.app",
  },
  {
    id: "sunflowers",
    title: "Sunflowers",
    image: "/images/sunflower.png",
    description:
      "A radiant field of sunflowers — a warm, painterly botanical scene.",
    link: "https://sunflower-umber-kappa.vercel.app",
  },
  {
    id: "lovers-rock",
    title: "Lovers Rock",
    image: "/images/lovers_rock.jpg",
    description:
      "A cozy retro TV-girl scene with warm, nostalgic vibes.",
    link: "https://tv-girl-kappa.vercel.app",
  },
  {
    id: "red-lily",
    title: "Red Lily",
    image: "/images/red_lily.png",
    description:
      "A bold crimson lily blossom rendered against a deep dark backdrop.",
    link: "https://netra2806.github.io/red-lily/",
  },
  {
    id: "eye",
    title: "Eye",
    image: "/images/eye.jpg",
    description:
      "A striking, surreal eye study with a luminous iris.",
    link: "https://eye-ivory.vercel.app",
  },
  {
    id: "pixel-cat",
    title: "Pixel Cat",
    image: "/images/pixel_cat.jpg",
    description: "A playful pixel-art cat scene.",
    link: "https://netra2806.github.io/pixel-cat/",
  },
  {
    id: "fish",
    title: "Fish",
    image: "/images/fish.jpg",
    description: "An underwater fish scene.",
    link: "https://netra2806.github.io/fish/",
  },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const images = useMemo(() => {
    const arr: string[] = [];
    for (let i = 0; i < NUM_INSTANCES; i++) {
      arr.push(PROJECTS[i % PROJECTS.length].image);
    }
    return arr;
  }, []);

  const selected = useMemo(
    () => PROJECTS.find((p) => p.id === selectedId) ?? null,
    [selectedId]
  );

  const handleInstanceClick = (instanceId: number) => {
    const project = PROJECTS[instanceId % PROJECTS.length];
    if (project) setSelectedId(project.id);
  };

  return (
    <main>
      <div className="h-screen" style={{ background: "#0a0e14" }}>
        <Scene avatars={images} onInstanceClick={handleInstanceClick} />
      </div>

      <div
        style={{
          position: "fixed",
          left: "50%",
          bottom: "28px",
          transform: "translateX(-50%)",
          pointerEvents: "none",
          zIndex: 10,
          fontSize: "11px",
          letterSpacing: "3px",
          textTransform: "uppercase",
          fontFamily: "monospace",
          color: "rgba(127,183,255,0.7)",
          whiteSpace: "nowrap",
        }}
      >
        Click on the images to view the projects
      </div>

      {selected && (
        <ProjectViewer project={selected} onClose={() => setSelectedId(null)} />
      )}
    </main>
  );
}
