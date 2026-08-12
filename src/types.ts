export interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  url: string; // Relative URL returned by the backend
  uploadedAt: string; // ISO Date string
}
