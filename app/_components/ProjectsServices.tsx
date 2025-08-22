import { INITIAL_PROJECTS } from "@/data/projects";
import { Project } from "@/types/project";
import { useState } from "react";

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
}
