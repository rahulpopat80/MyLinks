import React, { useState } from 'react';
import { 
  FileText, Image as ImageIcon, Music, Video, File, 
  Copy, Code, Link, CheckCircle2, ExternalLink
} from 'lucide-react';
import { UploadedFile } from '../types';
import { cn, formatBytes } from '../lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface FileListProps {
  files: UploadedFile[];
}

export function FileList({ files }: FileListProps) {
  if (files.length === 0) {
    return (
      <div className='bg-white border border-slate-200 rounded-3xl p-6 h-80 flex flex-col items-center justify-center text-slate-400'>
        <File className="w-12 h-12 mx-auto mb-4 opacity-20" />
        <p>No files uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className='bg-white border border-slate-200 rounded-3xl p-6 flex-1 flex flex-col min-h-0 overflow-hidden'>
      <div className='flex items-center justify-between mb-6 flex-shrink-0'>
        <h3 className='text-lg font-bold'>Recent Assets</h3>
        <button className='text-indigo-600 text-sm font-semibold hover:underline'>View All</button>
      </div>
      <div className='flex flex-col gap-3 overflow-y-auto pr-2 pb-4 h-full'>
        {files.map((file) => (
          <FileCard key={file.id} file={file} />
        ))}
      </div>
    </div>
  );
}

function FileCard({ file }: { file: UploadedFile; key?: React.Key }) {
  const [copiedType, setCopiedType] = useState<'link' | 'embed' | null>(null);

  // Generate the absolute URL. In a real environment, this gets the current domain
  // ensuring the links are always correct for sharing.
  const absoluteUrl = `${window.location.origin}${file.url}`;

  const handleCopy = async (type: 'link' | 'embed') => {
    let textToCopy = absoluteUrl;

    if (type === 'embed') {
      if (file.mimetype.startsWith('image/')) {
        textToCopy = `<img src="${absoluteUrl}" alt="${file.originalName}" />`;
      } else if (file.mimetype.startsWith('audio/')) {
        textToCopy = `<audio controls src="${absoluteUrl}"></audio>`;
      } else if (file.mimetype.startsWith('video/')) {
        textToCopy = `<video controls src="${absoluteUrl}"></video>`;
      } else if (file.mimetype === 'application/pdf') {
        textToCopy = `<embed src="${absoluteUrl}" width="100%" height="600px" type="application/pdf" />`;
      } else {
        textToCopy = `<a href="${absoluteUrl}" target="_blank" rel="noopener noreferrer">Download ${file.originalName}</a>`;
      }
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const Icon = getFileIcon(file.mimetype);

  return (
    <div className='flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 flex-shrink-0'>
      <div className='flex items-center gap-4 min-w-0'>
        <div className='w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0'>
          <Icon className="w-5 h-5" />
        </div>
        <div className='min-w-0'>
          <p className='font-semibold text-sm truncate text-slate-900'>{file.originalName}</p>
          <div className='flex items-center gap-2'>
            <p className='text-xs text-slate-400 truncate'>
              {window.location.host}{file.url}
            </p>
            <span className='text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/50 flex-shrink-0'>
              {formatBytes(file.size)}
            </span>
          </div>
        </div>
      </div>
      <div className='flex gap-2 pl-4 flex-shrink-0'>
        <button
          onClick={() => handleCopy('link')}
          className={cn(
            'px-3 py-1.5 border rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5',
            copiedType === 'link' 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          )}
        >
          {copiedType === 'link' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Link className="w-3.5 h-3.5" />}
          <span>{copiedType === 'link' ? 'Copied' : 'Copy Link'}</span>
        </button>
        <button
          onClick={() => handleCopy('embed')}
          className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 border',
            copiedType === 'embed'
              ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700'
          )}
        >
          {copiedType === 'embed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Code className="w-3.5 h-3.5" />}
          <span>{copiedType === 'embed' ? 'Copied' : 'Embed'}</span>
        </button>
      </div>
    </div>
  );
}

function getFileIcon(mimetype: string) {
  if (mimetype.startsWith('image/')) return ImageIcon;
  if (mimetype.startsWith('video/')) return Video;
  if (mimetype.startsWith('audio/')) return Music;
  if (mimetype === 'application/pdf') return FileText;
  return File;
}
