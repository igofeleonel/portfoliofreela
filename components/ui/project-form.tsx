"use client";

import { ProjectFormData } from "@/types/project";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "./input";

interface ProjectFormProps {
  formData: ProjectFormData;
  onFormChange: (data: ProjectFormData) => void;
  validationErrors: Record<string, string>;
  predefinedCategories: string[];
}

export function ProjectForm({
  formData,
  onFormChange,
  validationErrors,
  predefinedCategories,
}: ProjectFormProps) {
  return (
    <div className="space-y-4">
      <Input
        placeholder="Título do projeto"
        value={formData.title}
        onChange={(e) => onFormChange({ ...formData, title: e.target.value })}
        className={`border-gray-700 bg-gray-800 text-white ${
          validationErrors.title ? "border-red-500 focus:border-red-500" : ""
        }`}
      />
      {validationErrors.title && (
        <p className="text-sm text-red-500">{validationErrors.title}</p>
      )}

      <Select
        value={formData.category}
        onValueChange={(value) =>
          onFormChange({ ...formData, category: value })
        }
      >
        <SelectTrigger
          className={`border-gray-700 bg-gray-800 text-white ${
            validationErrors.category
              ? "border-red-500 focus:border-red-500"
              : ""
          }`}
        >
          <SelectValue placeholder="Selecione uma categoria" />
        </SelectTrigger>
        <SelectContent className="border-gray-700 bg-gray-800">
          {predefinedCategories.map((category) => (
            <SelectItem
              key={category}
              value={category}
              className="text-white hover:bg-gray-700"
            >
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {validationErrors.category && (
        <p className="text-sm text-red-500">{validationErrors.category}</p>
      )}

      <Textarea
        placeholder="Descrição do projeto"
        value={formData.description}
        onChange={(e) =>
          onFormChange({ ...formData, description: e.target.value })
        }
        className={`border-gray-700 bg-gray-800 text-white ${
          validationErrors.description
            ? "border-red-500 focus:border-red-500"
            : ""
        }`}
      />
      {validationErrors.description && (
        <p className="text-sm text-red-500">{validationErrors.description}</p>
      )}
    </div>
  );
}
