"use client";

import { z, ZodError } from "zod";
import type { ProjectFormData } from "@/types/project";
import { useState } from "react";

// Schema Zod
const projectSchema = z.object({
  title: z.string().min(3, "O título deve ter pelo menos 3 caracteres"),
  category: z.string().min(3, "A categoria deve ter pelo menos 3 caracteres"),
  description: z
    .string()
    .min(10, "A descrição deve ter pelo menos 10 caracteres"),
});

export function useProjectForm(
  initialData: ProjectFormData = { title: "", category: "", description: "" },
) {
  const [formData, setFormData] = useState<ProjectFormData>(initialData);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): boolean => {
    try {
      projectSchema.parse(formData);
      setValidationErrors({});
      return true;
    } catch (err: unknown) {
      if (err instanceof ZodError) {
        const flattened = err.flatten();
        const fieldErrors: Record<string, string[] | undefined> =
          flattened.fieldErrors;

        const errors: Record<string, string> = {};

        for (const key in fieldErrors) {
          const messages = fieldErrors[key];
          if (messages && messages.length > 0) {
            errors[key] = messages[0];
          }
        }

        setValidationErrors(errors);
      } else {
        console.error("Erro inesperado durante a validação:", err);
      }
      return false;
    }
  };

  // Está chamando a API/SEND-PROJECT assim quando o usuário preencher as informações do projeto que o cliente quer
  const submitForm = async (): Promise<boolean> => {
    if (!validateForm()) return false;

    setIsLoading(true);
    try {
      const response = await fetch("/api/send-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: { success: boolean; message: string } = await response.json();
      console.log("Resposta do servidor:", data);
      return data.success;
    } catch (err: unknown) {
      console.error("Erro ao enviar projeto:", err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: "", category: "", description: "" });
    setValidationErrors({});
  };

  return {
    formData,
    setFormData,
    validationErrors,
    isLoading,
    setIsLoading,
    validateForm,
    submitForm,
    resetForm,
  };
}
