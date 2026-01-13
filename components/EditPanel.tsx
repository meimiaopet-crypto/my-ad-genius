
import React, { useState } from 'react';

interface EditPanelProps {
  onEdit: (instruction: string) => void;
  isLoading: boolean;
  onDownload: () => void;
  hasImage: boolean;
}

const EditPanel: React.FC<EditPanelProps> = ({ onEdit, isLoading, onDownload, hasImage }) => {
  const [instruction, setInstruction] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (instruction.trim() && !isLoading) {
      onEdit(instruction);
      setInstruction('');
    }
  };

  if (!hasImage) return null;

  return (
    <div className="mt-6 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <i className="fas fa-wand-magic-sparkles text-indigo-500"></i>
          AI Quick Edits
        </h3>
        <button
          onClick={onDownload}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
        >
          <i className="fas fa-download"></i>
          Download
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="e.g. 'Add a professional laptop next to it' or 'Change lighting to sunset'..."
          className="flex-1 px-4 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !instruction.trim()}
          className={`px-4 py-2 rounded-lg text-white font-semibold transition-all ${
            isLoading || !instruction.trim() ? 'bg-slate-300' : 'bg-slate-900 hover:bg-black'
          }`}
        >
          {isLoading ? <i className="fas fa-spinner fa-spin"></i> : 'Apply'}
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mt-3">
        {['Make it warmer', 'More cinematic', 'Add retro filter', 'Remove background clutter'].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onEdit(suggestion)}
            disabled={isLoading}
            className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EditPanel;
