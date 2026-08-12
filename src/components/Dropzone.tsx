import React, { useCallback, useState } from 'react';
import { UploadCloud, File, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { UploadedFile } from '../types';

interface DropzoneProps {
  onUploadSuccess: (file: UploadedFile) => void;
}

export function Dropzone({ onUploadSuccess }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      setError(null);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        await uploadFile(e.dataTransfer.files[0]);
      }
    },
    []
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files.length > 0) {
      await uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      
      const newUploadedFile: UploadedFile = {
        id: crypto.randomUUID(),
        filename: data.filename,
        originalName: data.originalName,
        mimetype: data.mimetype,
        size: data.size,
        url: data.url,
        uploadedAt: new Date().toISOString(),
      };

      onUploadSuccess(newUploadedFile);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during upload.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div 
      className={cn(
        'bg-white border-2 border-dashed rounded-3xl flex-1 flex flex-col items-center justify-center p-12 text-center group hover:border-indigo-400 transition-colors relative',
        isDragging ? 'border-indigo-400 bg-indigo-50/20 scale-[1.01]' : 'border-slate-200'
      )}
    >
      <input
        type="file"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={handleFileSelect}
        disabled={isUploading}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      />
      
      {isUploading ? (
        <div className="flex flex-col items-center space-y-4 text-slate-600">
          <Loader2 className="w-16 h-16 animate-spin text-indigo-500 mb-4" />
          <p className="text-xl font-semibold mb-2">Uploading your file...</p>
        </div>
      ) : (
        <>
          <div className='w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 mb-4 group-hover:scale-110 transition-transform'>
            <svg width='32' height='32' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12'></path></svg>
          </div>
          <h2 className='text-xl font-semibold mb-2'>Drop anything to host instantly</h2>
          <p className='text-slate-400 max-w-sm mb-6'>Support for Images, PDFs, Audio, Video and Documents. Files will be public and embeddable.</p>
          <button className='bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 pointer-events-none'>
            Choose Files
          </button>
        </>
      )}

      {error && (
        <div className="mt-6 p-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 z-20 relative">
          {error}
        </div>
      )}
    </div>
  );
}
