"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, X } from "lucide-react";
import { ProjectForm } from "@/components/ui/project-form";
import { SuccessDialog } from "@/components/ui/success-dialog";
import { useProjectForm } from "@/hooks/use-project-form";
import type { Project } from "@/types/project";

// Import do EmailJS
import emailjs from "@emailjs/browser";

interface EmailServiceProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectAdded: (project: Project) => void;
  projectsLength: number;
  predefinedCategories: string[];
}

// Função para verificar se EmailJS está configurado
function isEmailConfigured() {
  return (
    !!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
    !!process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
    !!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  );
}

export function EmailServiceComponent({
  isOpen,
  onClose,
  onProjectAdded,
  projectsLength,
  predefinedCategories,
}: EmailServiceProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const {
    formData,
    setFormData,
    validationErrors,
    isLoading,
    setIsLoading,
    validateForm,
    resetForm,
  } = useProjectForm();

  const handleAddProject = async () => {
    if (!validateForm()) return;

    setShowSuccess(false);
    setIsLoading(true);

    try {
      if (isEmailConfigured()) {
        const templateParams = {
          project_title: formData.title,
          project_category: formData.category,
          project_description: formData.description,
          to_email: formData.email || "", // opcional se quiser incluir email do cliente
        };

        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
          templateParams,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        );
      }

      const project: Project = {
        id: projectsLength + 1,
        title: formData.title,
        category: formData.category,
        description: formData.description,
        image: generatePlaceholderSVG(),
        createdByUser: true,
      };

      onProjectAdded(project);
      resetForm();
      setShowSuccess(true);

      setTimeout(() => {
        onClose();
        setShowSuccess(false);
      }, 2000);
    } catch (error) {
      console.error("Erro ao enviar email via EmailJS:", error);

      // Mesmo em caso de erro, adiciona o projeto localmente
      const project: Project = {
        id: projectsLength + 1,
        title: formData.title,
        category: formData.category,
        description: formData.description,
        image: generatePlaceholderSVG(),
        createdByUser: true,
      };

      onProjectAdded(project);
      resetForm();
      setShowSuccess(true);

      setTimeout(() => {
        onClose();
        setShowSuccess(false);
      }, 2000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    setShowSuccess(false);
    onClose();
  };

  // Função para gerar placeholder SVG em código
  function generatePlaceholderSVG(width = 350, height = 200) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="#444" />
      <text x="50%" y="50%" fill="#fff" font-size="20" font-family="Arial" text-anchor="middle" alignment-baseline="middle">
        Placeholder
      </text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="border-gray-800 bg-gray-900 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">
            Adicionar Novo Projeto
          </DialogTitle>
        </DialogHeader>
        {showSuccess ? (
          <SuccessDialog
            title="Projeto Enviado com Sucesso!"
            message="Seu projeto foi adicionado à lista."
          />
        ) : (
          <div className="space-y-4">
            <ProjectForm
              formData={formData}
              onFormChange={setFormData}
              validationErrors={validationErrors}
              predefinedCategories={predefinedCategories}
            />
            <div className="flex gap-2">
              <Button
                onClick={handleAddProject}
                disabled={isLoading}
                className="flex-1 text-white"
                style={{ backgroundColor: "#06C569" }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adicionando...
                  </>
                ) : (
                  "Adicionar Projeto"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
                className="border-gray-700 bg-transparent text-gray-400 hover:bg-gray-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
