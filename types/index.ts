// filepath: c:\Users\chris\Downloads\rgie-nextjs\rgie-nextjs\types\index.ts
export interface Connection {
  id?: number;
  title: string;
  description: string;
  image: string;
  steps: string[];
  tips: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Rule {
  id: number;
  title: string;
  description: string;
  category: string;
  content: string;
  isActive: boolean;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}
