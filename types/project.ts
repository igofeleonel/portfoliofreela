export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  createdByUser?: boolean;
  adminRating?: number;
  clientRating?: number;
  isCompleted?: boolean;
  siteUrl?: string;
}

export interface ProjectFormData {
  email: string;
  title: string;
  category: string;
  description: string;
  siteUrl?: string;
}
