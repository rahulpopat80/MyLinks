import React, { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { Dropzone } from './components/Dropzone';
import { FileList } from './components/FileList';
import { UploadedFile } from './types';

export default function App() {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  // Load files from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('mylinks_files');
    if (saved) {
      try {
        setFiles(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved files');
      }
    }
  }, []);

  const handleUploadSuccess = (newFile: UploadedFile) => {
    const updatedFiles = [newFile, ...files];
    setFiles(updatedFiles);
    localStorage.setItem('mylinks_files', JSON.stringify(updatedFiles));
  };

  // Mock calculation for storage
  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  const totalGB = (totalSize / (1024 * 1024 * 1024)).toFixed(1);
  const percentage = Math.min((totalSize / (50 * 1024 * 1024 * 1024)) * 100, 100);

  return (
    <div className='h-screen w-full flex flex-col bg-[#F9FAFB] font-sans text-[#111827] overflow-hidden'>
      <nav className='flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200'>
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center'>
            <div className='w-3 h-3 bg-white rounded-sm'></div>
          </div>
          <span className='text-xl font-bold tracking-tight'>mylinks</span>
        </div>
        <div className='flex items-center gap-6'>
          <div className='relative'>
            <input type='text' placeholder='Search assets...' className='w-64 pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 outline-none' />
            <div className='absolute left-3 top-2.5 text-slate-400'>
              <svg width='16' height='16' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'></path></svg>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-xs'>
              JD
            </div>
          </div>
        </div>
      </nav>

      <main className='flex-1 flex gap-6 p-6 overflow-hidden max-w-7xl mx-auto w-full'>
        <aside className='w-64 flex flex-col gap-6 flex-shrink-0'>
          <div className='bg-white p-5 rounded-2xl border border-slate-200 shadow-sm'>
            <h3 className='text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4'>Storage</h3>
            <div className='flex items-end justify-between mb-2'>
              <span className='text-2xl font-bold'>{totalGB}<span className='text-sm font-normal text-slate-400'>GB</span></span>
              <span className='text-xs text-slate-400'>of 50GB</span>
            </div>
            <div className='w-full bg-slate-100 h-2 rounded-full overflow-hidden'>
              <div className='bg-indigo-500 h-full' style={{ width: `${Math.max(percentage, 1)}%` }}></div>
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <button className='flex items-center gap-3 px-4 py-2.5 bg-indigo-50 rounded-xl text-indigo-700 font-medium'>
              <svg width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z'></path></svg>All Files
            </button>
            <button className='flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors'>
              <svg width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'></path></svg>Images
            </button>
            <button className='flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors'>
              <svg width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3'></path></svg>Audio
            </button>
            <button className='flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors'>
              <svg width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z'></path></svg>Video
            </button>
            <button className='flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors'>
              <svg width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'><path d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z'></path></svg>Documents
            </button>
          </div>
        </aside>

        <section className='flex-1 flex flex-col gap-6 overflow-hidden'>
          <Dropzone onUploadSuccess={handleUploadSuccess} />
          <FileList files={files} />
        </section>
      </main>
    </div>
  );
}

