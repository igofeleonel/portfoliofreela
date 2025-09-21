"use client";

import { useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/types/project";

export interface ProjectCardProps {
  project: Project;
  onRatingAction: (
    projectId: number,
    rating: number,
    type: "admin" | "client",
  ) => void;
}

export function ProjectCard({ project, onRatingAction }: ProjectCardProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const [userRating, setUserRating] = useState(project.clientRating || 0);

  const handleRatingClick = (star: number) => {
    setUserRating(star);
    onRatingAction(project.id, star, "client");
  };

  const StarRating = () => (
    <div className="mt-4 flex flex-col gap-1">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => handleRatingClick(star)}
            className="p-0 transition-transform duration-200 hover:scale-110"
          >
            <Star
              className={`h-5 w-5 ${
                star <= (hoverRating || userRating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-600 hover:text-yellow-400"
              } transition-colors duration-200`}
            />
          </button>
        ))}
      </div>

      {userRating > 0 && (
        <p className="mt-1 text-xs text-green-400">
          Obrigado pela avaliação de {userRating}{" "}
          {userRating === 1 ? "estrela" : "estrelas"}!
        </p>
      )}
    </div>
  );

  return (
    <Card className="group mx-auto w-full max-w-sm overflow-hidden border-gray-800 bg-gray-900/50 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:bg-gray-900/70 hover:shadow-2xl sm:max-w-md md:max-w-lg">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            width={700}
            height={400}
            className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-56 md:h-64"
            style={{ maxWidth: "100%", height: "auto" }}
          />
          <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />
          {project.isCompleted && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-green-600 text-xs text-white">
                Finalizado
              </Badge>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-3">
            <Badge
              variant="secondary"
              className="bg-gray-800 text-xs text-gray-300 hover:bg-gray-700"
            >
              {project.category}
            </Badge>
          </div>

          <h3 className="mb-3 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#06C569] sm:text-xl md:text-2xl">
            {project.title}
          </h3>

          <p className="text-xs leading-relaxed text-gray-400 sm:text-sm md:text-base">
            {project.description}
          </p>

          <StarRating />

          {project.siteUrl && (
            <Button
              className="group/btn mt-4 w-full font-medium text-white"
              size="sm"
              style={{ backgroundColor: "#06C569" }}
              onClick={() => window.open(project.siteUrl, "_blank")}
            >
              <Badge
                variant="outline"
                className="mr-2 border-white/20 text-xs text-white"
              >
                Ver Projeto
              </Badge>
              <ExternalLink className="ml-1 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
