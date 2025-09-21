import React from 'react';

interface UrlInputProps {
  url: string;
  onUrlChange: (url: string) => void;
  onDownload: () => void;
  onSelectDirectory: () => void;
  dirHandle: FileSystemDirectoryHandle | null;
}

const UrlInput: React.FC<UrlInputProps> = ({
  url,
  onUrlChange,
  onDownload,
  onSelectDirectory,
  dirHandle,
}) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-4 md:p-6 mt-8">
      <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
        <button
          className="p-3 bg-blue-500 rounded-md text-white hover:bg-blue-600 transition"
          onClick={onSelectDirectory}
          aria-label="Select download folder"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
        </button>
        <input
          type="text"
          value={url}
          // Fix: Cast e.currentTarget to `any` to safely access value.
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUrlChange((e.currentTarget as any).value)}
          placeholder="Enter a Tidal URL"
          className="w-full bg-slate-700 text-white rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <button
          onClick={onDownload}
          className="px-8 py-3 rounded-md font-semibold text-white transition-all duration-200 ease-in-out w-40 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-700 disabled:opacity-50"
          disabled={!dirHandle || !url.trim()}
        >
          Download
        </button>
      </div>
      {dirHandle && (
        <p className="text-center text-sm text-slate-400 mt-3">
          Selected Folder: <strong>{dirHandle.name}</strong>
        </p>
      )}
    </div>
  );
};

export default UrlInput;
