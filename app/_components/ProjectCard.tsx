"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Loader2,
  MoreVertical,
  Edit,
  Trash2,
  Star,
  ExternalLink,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types/project";

export interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (projectId: number) => void;
  onComplete: (project: Project) => void;
  onRatingAction: (
    projectId: number,
    rating: number,
    type: "admin" | "client",
  ) => void;
}

export function ProjectCard({
  project,
  onEdit,
  onDelete,
  onComplete,
  onRatingAction,
}: ProjectCardProps) {
  const ProjectInDevelopment = () => (
    <div className="relative flex h-48 items-center justify-center bg-gray-800">
      <div className="p-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-700">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
        <p className="text-sm font-medium text-gray-300">
          Seu site está em andamento...
        </p>
        <p className="mt-2 text-xs text-gray-500">Em breve estará disponível</p>
      </div>

      <div className="absolute top-2 right-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 bg-black/50 p-0 text-white hover:bg-black/70"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-gray-700 bg-gray-800">
            <DropdownMenuItem
              onClick={() => onComplete(project)}
              className="cursor-pointer text-green-400 hover:bg-gray-700"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Finalizar
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onEdit(project)}
              className="cursor-pointer text-white hover:bg-gray-700"
            >
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(project.id)}
              className="cursor-pointer text-red-400 hover:bg-gray-700"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  const StarRating = () => (
    <div className="mt-4 flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRatingAction(project.id, star, "client")}
          className="p-0 transition-transform duration-200 hover:scale-110"
        >
          <Star
            className={`h-5 w-5 ${
              star <= (project.clientRating || 0)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-600 hover:text-yellow-400"
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <Card className="group overflow-hidden border-gray-800 bg-gray-900/50 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:bg-gray-900/70 hover:shadow-2xl">
      <CardContent className="p-0">
        {project.createdByUser && !project.isCompleted ? (
          <ProjectInDevelopment />
        ) : (
          <div className="relative overflow-hidden">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              width={350}
              height={200}
              className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />
            {project.createdByUser && project.isCompleted && (
              <div className="absolute top-2 left-2">
                <Badge className="bg-green-600 text-xs text-white">
                  Finalizado
                </Badge>
              </div>
            )}
          </div>
        )}

        {/* Project Content */}
        <div className="p-6">
          <div className="mb-3">
            <Badge
              variant="secondary"
              className="bg-gray-800 text-xs text-gray-300 hover:bg-gray-700"
            >
              {project.category}
            </Badge>
          </div>

          <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#06C569]">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-gray-400">
            {project.description}
          </p>

          {project.createdByUser && !project.isCompleted && (
            <div className="mt-4">
              <p className="text-xs text-gray-500 italic">
                Projeto em desenvolvimento - funcionalidades serão habilitadas
                em breve
              </p>
            </div>
          )}

          {(!project.createdByUser || project.isCompleted) && (
            <>
              <StarRating />

              <Button
                className="group/btn mt-4 w-full font-medium text-white"
                size="sm"
                style={{ backgroundColor: "#06C569" }}
                onClick={() => {
                  if (project.siteUrl) {
                    window.open(project.siteUrl, "_blank");
                  }
                }}
              >
                <Badge
                  variant="outline"
                  className="mr-2 border-white/20 text-xs text-white"
                >
                  Ver Projeto
                </Badge>
                {project.siteUrl ? (
                  <ExternalLink className="ml-1 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                ) : (
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                )}
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
