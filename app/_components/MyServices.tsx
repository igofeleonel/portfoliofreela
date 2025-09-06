"use client";

import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { Project } from "@/types/project";
import { INITIAL_PROJECTS } from "@/data/projects";

// Cores do tema
const THEME_COLORS: Record<string, string> = {
  primary: "#06C569",
  background: "#0F0F0F",
};

// Categorias pré-definidas
const PREDEFINED_CATEGORIES: string[] = [
  "Landing Page",
  "E-commerce",
  "Sistema Empresarial",
  "Portfolio",
  "Blog",
];

// Função simplificada de operações
function handleProjectOperations({
  projects,
  setProjects,
}: {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}) {
  // Função para avaliar projetos
  function handleRating(
    projectId: number,
    rating: number,
    type: "admin" | "client",
  ) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, rating: rating } : p)),
    );
  }

  return {
    handleRating,
  };
}

export function MyServices() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  const operations = handleProjectOperations({ projects, setProjects });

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
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-400">
            Conheça alguns dos projetos que desenvolvi, cada um com sua própria
            identidade e propósito único.
          </p>
        </div>

        {/* Projects Grid and Assessment*/}
        <div className="ld:grid-cols-3 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onRatingAction={operations.handleRating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
