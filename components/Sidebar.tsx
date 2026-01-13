
import React from 'react';
import { AspectRatio, B2BScenario } from '../types';

interface SidebarProps {
  productName: string;
  setProductName: (val: string) => void;
  adCopy: string;
  setAdCopy: (val: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (val: AspectRatio) => void;
  scenario: B2BScenario;
  setScenario: (val: B2BScenario) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  productName,
  setProductName,
  adCopy,
  setAdCopy,
  aspectRatio,
  setAspectRatio,
  scenario,
  setScenario,
  onGenerate,
  isLoading
}) => {
  const ratios: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];
  const scenarios = Object.values(B2BScenario);

  return (
    <div className="w-full lg:w-80 bg-white border-r border-slate-200 h-full flex flex-col p-6 overflow-y-auto custom-scrollbar">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <i className="fas fa-bullhorn text-indigo-600"></i>
          AdGenius Studio
        </h1>
        <p className="text-sm text-slate-500 mt-1">B2B Material Generator</p>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g. Nexus 5000 Router"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Ad Copy / Description</label>
          <textarea
            value={adCopy}
            onChange={(e) => setAdCopy(e.target.value)}
            rows={4}
            placeholder="High performance networking for modern enterprise..."
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Scene Context</label>
          <select
            value={scenario}
            onChange={(e) => setScenario(e.target.value as B2BScenario)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          >
            {scenarios.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Aspect Ratio</label>
          <div className="grid grid-cols-3 gap-2">
            {ratios.map((r) => (
              <button
                key={r}
                onClick={() => setAspectRatio(r)}
                className={`py-2 text-xs font-medium rounded-md border transition-all ${
                  aspectRatio === r
                    ? 'bg-indigo-50 border-indigo-600 text-indigo-600'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !productName}
        className={`w-full py-3 mt-8 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 ${
          isLoading || !productName ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200'
        }`}
      >
        {isLoading ? (
          <>
            <i className="fas fa-circle-notch fa-spin"></i>
            Generating...
          </>
        ) : (
          <>
            <i className="fas fa-magic"></i>
            Generate Material
          </>
        )}
      </button>
    </div>
  );
};

export default Sidebar;
