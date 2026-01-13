
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import EditPanel from './components/EditPanel';
import { AspectRatio, B2BScenario } from './types';
import { generateVisualPrompt, generateImage, editImage } from './services/geminiService';

const App: React.FC = () => {
  // Config state
  const [productName, setProductName] = useState('');
  const [adCopy, setAdCopy] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [scenario, setScenario] = useState<B2BScenario>(B2BScenario.Office);

  // Status state
  const [isLoading, setIsLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);

  const addStep = (msg: string) => {
    setGenerationSteps(prev => [...prev.slice(-4), msg]);
  };

  const handleGenerateBase = async () => {
    setIsLoading(true);
    setError(null);
    setGenerationSteps([]);
    try {
      addStep("Analyzing B2B requirements...");
      const prompt = await generateVisualPrompt(productName, adCopy, scenario);
      
      addStep("Composing realistic scene...");
      const imageUrl = await generateImage(prompt, aspectRatio);
      
      setCurrentImage(imageUrl);
      addStep("Base material generated successfully.");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (instruction: string) => {
    if (!currentImage) return;
    setIsLoading(true);
    setError(null);
    try {
      addStep(`Applying edit: ${instruction}...`);
      const updatedUrl = await editImage(currentImage, instruction, aspectRatio);
      setCurrentImage(updatedUrl);
      addStep("Image updated successfully.");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Edit failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const downloadImage = () => {
    if (!currentImage) return;
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = `b2b-ad-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper to determine image container sizing
  const getAspectRatioClasses = () => {
    switch (aspectRatio) {
      case '16:9': return 'aspect-video';
      case '9:16': return 'aspect-[9/16] max-h-[70vh]';
      case '4:3': return 'aspect-[4/3]';
      case '3:4': return 'aspect-[3/4] max-h-[70vh]';
      default: return 'aspect-square';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        productName={productName}
        setProductName={setProductName}
        adCopy={adCopy}
        setAdCopy={setAdCopy}
        aspectRatio={aspectRatio}
        setAspectRatio={setAspectRatio}
        scenario={scenario}
        setScenario={setScenario}
        onGenerate={handleGenerateBase}
        isLoading={isLoading}
      />

      <main className="flex-1 flex flex-col h-full overflow-y-auto p-4 lg:p-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
          {/* Header */}
          <div className="mb-6 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Canvas</h2>
              <p className="text-slate-500 text-sm">Visualize your professional ad materials here.</p>
            </div>
            {currentImage && (
              <div className="hidden lg:block">
                <span className="text-xs font-mono bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                  {aspectRatio}
                </span>
              </div>
            )}
          </div>

          {/* Main Visual Area */}
          <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
            {currentImage ? (
              <div className={`relative w-full max-w-full overflow-hidden rounded-2xl shadow-2xl bg-white border border-slate-200 transition-all duration-500 ease-in-out ${getAspectRatioClasses()}`}>
                <img 
                  src={currentImage} 
                  alt="Generated B2B Ad" 
                  className="w-full h-full object-contain"
                />
                {isLoading && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      <div className="text-indigo-900 font-semibold animate-pulse text-sm">
                        {generationSteps[generationSteps.length - 1] || "Processing..."}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-12 text-center bg-white/50">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <i className="fas fa-image text-4xl text-slate-300"></i>
                </div>
                <h3 className="text-lg font-semibold text-slate-700">No Content Generated</h3>
                <p className="text-slate-500 max-w-sm mt-2">
                  Configure your product details on the sidebar and click "Generate Material" to create your realistic B2B scenario.
                </p>
              </div>
            )}

            {error && (
              <div className="mt-4 w-full p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-3">
                <i className="fas fa-exclamation-circle text-lg"></i>
                {error}
              </div>
            )}
          </div>

          {/* Bottom Panel */}
          <EditPanel 
            onEdit={handleEdit} 
            isLoading={isLoading} 
            onDownload={downloadImage}
            hasImage={!!currentImage}
          />

          {/* Activity Log */}
          {generationSteps.length > 0 && (
            <div className="mt-6">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">Activity Log</h4>
              <div className="space-y-1">
                {generationSteps.map((step, i) => (
                  <div key={i} className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
