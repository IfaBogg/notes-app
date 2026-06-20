export type Note = {
  id: string;
  title: string;
  content: string;
  category?: string | null;
  favorite?: boolean;
  createdAt: Date;
};
