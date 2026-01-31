"use client";

import { useState, useRef } from "react";
import { Drawer } from "vaul";
import Image from "next/image";
import { BlossomCarousel } from "@blossom-carousel/react";
import "@blossom-carousel/core/style.css";

interface Project {
  id: string;
  title: string;
  image: string;
  description?: string;
  heroImage?: string;
  gallery?: string[];
}

const projects: Project[] = [
  { id: "project-1", title: "Ditto", image: "/projects/ditto.png" },
  {
    id: "project-2",
    title: "Namma Yatri",
    image: "/projects/ny.png",
    heroImage: "/projects/ny.png",
    description:
      "We're a team of 30 designers and engineers who work closely and keep design at the center. Beyond client work, we experiment with code, design, and internal product ideas—an ongoing practice that sharpens our craft.",
    gallery: ["/projects/ny.png", "/projects/ny.png", "/projects/ny.png"],
  },
  { id: "project-3", title: "Typeface", image: "/projects/typeface.png" },
  { id: "project-4", title: "Typeface", image: "/projects/typeface-1.png" },
  { id: "project-5", title: "UI", image: "/projects/ui.png" },
  { id: "project-6", title: "Chennai One", image: "/projects/chennai-one.png" },
  { id: "project-7", title: "Recollect", image: "/projects/recollect.png" },
  { id: "project-8", title: "UI Elements", image: "/projects/ui-elements.png" },
  { id: "project-9", title: "UI Design", image: "/projects/ui-1.png" },
  { id: "project-10", title: "Recollect", image: "/projects/recollect-1.png" },
];

export default function Carousel() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleClose = () => {
    setIsClosing(true);
    // Wait for transition to complete before actually closing
    closeTimeoutRef.current = setTimeout(() => {
      setSelectedProject(null);
      setIsClosing(false);
    }, 800);
  };

  const handleOpen = (project: Project) => {
    // Cancel any pending close timeout
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsClosing(false);
    setSelectedProject(project);
  };

  return (
    <div className="w-full">
      <BlossomCarousel className="carousel">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpen(project)}
            className="carousel-item bg-gray-300 cursor-pointer overflow-hidden relative"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </BlossomCarousel>

      <Drawer.Root
        open={selectedProject !== null && !isClosing}
        onOpenChange={(open) => {
          if (!open && selectedProject) {
            handleClose();
          }
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-white/95 backdrop-blur-[2px]" />
          <Drawer.Content
            ref={contentRef}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 bg-white rounded-t-[24px] outline-none max-h-[96vh] w-[50%] overflow-hidden flex flex-col"
          >
            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1">
              {/* Hero Image Section */}
              <div className="relative w-full h-[400px] md:h-[585px] overflow-hidden">
                {/* Drag Handle - overlays image with transparent bg */}
                <div className="absolute top-0 left-0 right-0 z-10 pt-3 pb-2 flex justify-center">
                  <div className="w-12 h-1.5 rounded-full bg-white mix-blend-difference" />
                </div>
                {selectedProject && (
                  <Image
                    src={selectedProject.heroImage || selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover pointer-events-none"
                  />
                )}
              </div>

              {/* Content Section */}
              <div className="flex flex-col gap-[78px] items-center py-[102px] px-4">
                {/* Title and Description */}
                <div className="flex flex-col gap-[21px] w-full max-w-[494px]">
                  <Drawer.Title
                    className="text-[#101010] text-[36px] tracking-[-0.36px] leading-[1.5]"
                    style={{ fontFamily: '"Timeless Serif", sans-serif' }}
                  >
                    {selectedProject?.title}
                  </Drawer.Title>
                  <p
                    className="text-[#585858] text-[18px] tracking-[-0.09px] leading-[1.5]"
                  >
                    {selectedProject?.description ||
                      "Project details will go here. You can add more content about the selected project."}
                  </p>
                </div>

                {/* Gallery Grid */}
                {selectedProject?.gallery && selectedProject.gallery.length > 0 && (
                  <div className="w-full max-w-[842px]">
                    <div className="flex flex-wrap gap-[14px] justify-center">
                      {selectedProject.gallery.map((img, index) => (
                        <div
                          key={index}
                          className="relative w-full sm:w-[calc(50%-7px)] lg:w-[414px] aspect-square overflow-hidden"
                        >
                          <Image
                            src={img}
                            alt={`${selectedProject.title} gallery ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
