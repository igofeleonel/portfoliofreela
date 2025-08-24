"use client";

import { Button } from "@/components/ui/button";
import { INITIAL_PROJECTS } from "@/data/projects";
import { useProjectForm } from "@/hooks/use-project-form";
import { ProjectCard } from "./ProjectCard";
import { Project } from "@/types/project";
import { handleProjectOperations } from "@/utils/projects";
import { Loader2, Plus, X } from "lucide-react";
import { useState } from "react";
import { EmailServiceComponent } from "./Email-service-component";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SuccessDialog } from "@/components/ui/success-dialog";
import { ProjectForm } from "@/components/ui/project-form";

//THEME_COLORS atualizado
const THEME_COLORS: Record<string, string> = {
  primary: "#06C569",
};

// Categorias pré-definadas
const PREDEFINED_CATEGORIES: string[] = [
  "Landing Page",
  "E-commerce",
  "Sistema Empresarial",
  "Portfolio",
  "Blog",
];

export function ProjectsServices() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false);
  const [completingProject, setCompletingProject] = useState<Project | null>(
    null,
  );
  const [completionUrl, setCompletionUrl] = useState("");

  const {
    formData,
    setFormData,
    validationErrors,
    isLoading,
    setIsLoading,
    validateForm,
    resetForm,
  } = useProjectForm();

  const operations = handleProjectOperations({
    projects,
    setProjects,
    setEditingProject,
    setFormData,
    setIsEditDialogOpen,
    setIsDeleteDialogOpen,
    setProjectToDelete,
    setShowDeleteSuccess,
    setIsCompleteDialogOpen,
    setCompletingProject,
    setCompletionUrl,
    setShowSuccess,
    formData,
    validateForm,
    resetForm,
    setIsLoading,
    editingProject,
    projectToDelete,
    completingProject,
    completionUrl,
  });

  return (
    <section
      className="px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: THEME_COLORS.background }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <h2 className="text-4xl font-bold text-white md:text-5xl">
              Meus Projetos
            </h2>
            <Button
              size="sm"
              className="font-medium text-white"
              style={{ backgroundColor: THEME_COLORS.primary }}
              onClick={() => setIsAddDialogOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Adicionar
            </Button>
          </div>
          <p className="mx-auto max-w-2xl text-xl text-gray-400">
            Conheça alguns dos projetos que desenvolvi, cada um com sua própria
            identidade e propósito único.
          </p>
        </div>

        {/* EmailJs Component */}
        <EmailServiceComponent
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onProjectAdded={operations.handleProjectAdded}
          projectsLength={projects.length}
          predefinedCategories={PREDEFINED_CATEGORIES}
        />

        {/* Editing Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="border-gray-800 bg-gray-900 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Editar Projeto</DialogTitle>
            </DialogHeader>
            {showSuccess ? (
              <SuccessDialog
                title="Projeto Editado com Sucesso!"
                message="As alterações foram salvas."
              />
            ) : (
              <div className="space-y-4">
                <ProjectForm
                  formData={formData}
                  onFormChange={setFormData}
                  validationErrors={validationErrors}
                  predefinedCategories={PREDEFINED_CATEGORIES}
                />
                <div className="flex gap-2">
                  <Button
                    onClick={operations.handleSaveEdit}
                    disabled={isLoading}
                    className="flex-1 text-white"
                    style={{ backgroundColor: THEME_COLORS.primary }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Salvando ...
                      </>
                    ) : (
                      "Salvar Alterações"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditDialogOpen(false)}
                    disabled={isLoading}
                    className="border-gray-700 text-gray-400 hover:bg-gray-800"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="border-gray-800 bg-gray-900 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">
                Confirmar Exclusão
              </DialogTitle>
            </DialogHeader>
            {showDeleteSuccess ? (
              <SuccessDialog
                title="Projeto Excluido com Sucesso!"
                message="O projeto foi removido da lista."
              />
            ) : (
              <div className="space-y-6">
                <div className="py-4 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-500 bg-red-500/20">
                    <X className="h-8 w-8 text-red-500" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    Deseja excluir este projeto?
                  </h3>
                  <p className="text-sm text-gray-400">
                    Esta ação não pode ser desfeita.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={operations.confirmDeleteProject}
                    className="flex-1 bg-red-600 text-white hover:bg-red-700"
                  >
                    Sim, Excluir
                  </Button>
                  <Button
                    variant="outline"
                    onClick={operations.cancelDeleteProject}
                    className="flex-1 border-gray-700 bg-transparent text-gray-400 hover:bg-gray-800"
                  >
                    Não, Cancelar
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Complete Dialog */}
        <Dialog
          open={isCompleteDialogOpen}
          onOpenChange={setIsCompleteDialogOpen}
        >
          <DialogContent className="border-gray-800 bg-gray-900 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">
                Finalizar Projeto
              </DialogTitle>
            </DialogHeader>
            {showSuccess ? (
              <SuccessDialog
                title="Projeto Finalizado com Sucesso!"
                message="O cliente agora pode visualizar o site."
              />
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-400">
                  Adicione a URL do site finalizado para que o cliente possa
                  visualizá-lo:
                </p>
                <input
                  placeholder="https://exemplo.com"
                  value={completionUrl}
                  onChange={(e) => setCompletionUrl(e.target.value)}
                  className="w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-white"
                />
                <div className="flex gap-2">
                  <Button
                    onClick={operations.handleFinalizeProject}
                    disabled={isLoading || !completionUrl.trim()}
                    className="flex-1 text-white"
                    style={{ backgroundColor: THEME_COLORS.primary }}
                  >
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      "Finalizar Projeto"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsCompleteDialogOpen(false)}
                    className="border-gray-700 text-gray-400 hover:bg-gray-800"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Projects Grid */}
        <div className="ld:grid-cols-3 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={operations.handleEditProject}
              onDelete={operations.handleDeleteProject}
              onComplete={operations.handleCompleteProject}
              onRatingAction={operations.handleRating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
