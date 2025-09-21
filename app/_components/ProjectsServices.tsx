/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
"use client";

import { useState } from "react";
import { INITIAL_PROJECTS } from "@/data/projects";
import { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";

// Cores do tema
const THEME_COLORS: Record<string, string> = {
  primary: "#06C569",
  background: "#0F0F0F",
};

export function ProjectsServices() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  // Função para atualizar a classificação do projeto
  const handleRating = (
    projectId: number,
    rating: number,
    type: "admin" | "client",
  ) => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === projectId ? { ...proj, clientRating: rating } : proj,
      ),
    );
  };

  return (
    <section
      className="px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: THEME_COLORS.background }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Meus Projetos
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
            Conheça alguns dos projetos que desenvolvi, cada um com sua própria
            identidade e propósito único.
          </p>
        </div>

        {/* Projects Grid Responsivo */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex w-full justify-center" // centraliza o card no grid
            >
              <ProjectCard project={project} onRatingAction={handleRating} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
