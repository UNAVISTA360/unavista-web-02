
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  category: 'FPV' | '360' | 'Fotografía' | 'Arquitectura';
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
