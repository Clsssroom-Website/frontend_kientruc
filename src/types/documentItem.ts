export interface DocumentItemProps {
  documentId: string;
  title: string;
  description: string | null;
  fileUrl: string | null;
  uploadedAt: string;
  creator: {
    name: string;
    email: string;
  };
}