import { Project } from "@/types/project";

interface ProjectOperationProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setEditingProject: React.Dispatch<React.SetStateAction<Project | null>>;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  setIsEditDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsDeleteDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setProjectToDelete: React.Dispatch<React.SetStateAction<number | null>>;
  setShowDeleteSuccess: React.Dispatch<React.SetStateAction<boolean>>;
  setIsCompleteDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setCompletingProject: React.Dispatch<React.SetStateAction<Project | null>>;
  setCompletionUrl: React.Dispatch<React.SetStateAction<string>>;
  setShowSuccess: React.Dispatch<React.SetStateAction<boolean>>;
  formData: any;
  validateForm: () => boolean;
  resetForm: () => void;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  editingProject: Project | null;
  projectToDelete: number | null;
  completingProject: Project | null;
  completionUrl: string;
}

export function handleProjectOperations(props: ProjectOperationProps) {
  const {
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
  } = props;

  const handleDeleteProject = (projectId: number) => {
    setProjectToDelete(projectId);
    setIsDeleteDialogOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      category: project.category,
      description: project.description,
    });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editingProject || !validateForm()) return;

    setIsLoading(true);

    try {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editingProject.id
            ? { ...project, ...formData }
            : project,
        ),
      );

      resetForm();
      setShowSuccess(true);

      setTimeout(() => {
        setIsEditDialogOpen(false);
        setShowSuccess(false);
        setEditingProject(null);
      }, 2000);
    } catch (error) {
      console.log("Erro ao editar projeto", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProjectAdded = (project: Project) => {
    setProjects((prev) => [...prev, project]);
  };

  const handleRating = (
    projectId: number,
    rating: number,
    type: "admin" | "client",
  ) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, [`${type}Rating`]: rating }
          : project,
      ),
    );
  };

  const confirmDeleteProject = () => {
    if (!projectToDelete) return;

    setProjects((prev) =>
      prev.filter((project) => project.id !== projectToDelete),
    );
    setShowDeleteSuccess(true);

    setTimeout(() => {
      setIsDeleteDialogOpen(false);
      setShowDeleteSuccess(false);
      setProjectToDelete(null);
    }, 2000);
  };

  const cancelDeleteProject = () => {
    setIsDeleteDialogOpen(false);
    setProjectToDelete(null);
  };

  const handleCompleteProject = (project: Project) => {
    setCompletingProject(project);
    setCompletionUrl("");
    setIsCompleteDialogOpen(true);
  };

  const handleFinalizeProject = async () => {
    if (!completingProject || !completionUrl.trim()) return;

    setIsLoading(true);

    try {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === completingProject.id
            ? {
                ...project,
                isCompleted: true,
                siteUrl: completionUrl,
                image: `/placeholder.svg?height=200&width=350&query=${encodeURIComponent(project.title + " website screenshot")}`,
              }
            : project,
        ),
      );

      setCompletionUrl("");
      setShowSuccess(true);

      setTimeout(() => {
        setIsCompleteDialogOpen(false);
        setShowSuccess(false);
        setCompletingProject(null);
      }, 2000);
    } catch (error) {
      console.error("Erro ao finalizar projeto", error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    handleDeleteProject,
    handleEditProject,
    handleSaveEdit,
    handleProjectAdded,
    handleRating,
    confirmDeleteProject,
    cancelDeleteProject,
    handleCompleteProject,
    handleFinalizeProject,
  };
}
