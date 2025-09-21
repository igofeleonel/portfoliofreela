/* eslint-disable jsx-a11y/heading-has-content */
"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  features?: string[];
  price?: string;
  duration?: string;
  onSelect?: () => void;
}

export function ServiceCard({
  title,
  category,
  description,
  image,
  features = [],
  price,
  duration,
  onSelect,
}: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden border-gray-800 bg-gray-900/50 transition-all duration-500 backdrop:blur-sm hover:scale-105 hover:bg-gray-900/70 hover:shadow-2xl">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={350}
            height={200}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <div className="p-6">
          <div className="mb-3">
            <Badge
              variant="secondary"
              className="bg-gray-800 text-xs text-gray-300 hover:bg-gray-700"
            >
              {category}
            </Badge>
          </div>
        </div>

        <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#06C569]"></h3>

        <p className="mb-4 text-sm leading-relaxed text-gray-400">
          {description}
        </p>

        {features.length > 0 && (
          <ul className="mb-4 space-y-1 text-xs text-gray-400">
            {features.map((features, index) => (
              <li key={index} className="flex items-center">
                <span className="mr-2 h-1 w-1 rounded-full bg-[#06C569]"></span>
                {features}
              </li>
            ))}
          </ul>
        )}

        <div className="mb-4 flex items-center justify-between">
          {price && (
            <span className="text-lg font-bold text-[#06C569]">{price}</span>
          )}
          {duration && (
            <span className="text-xs text-gray-500">{duration}</span>
          )}
        </div>

        <Button
          className="group/btn w-full font-medium text-white"
          size="sm"
          style={{ backgroundColor: "#06C569" }}
          onClick={onSelect}
        >
          Solicitar Serviço
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
