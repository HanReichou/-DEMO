import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';
import { Wand2, Upload, Download, Loader2, Share2, ArrowLeft, Plus } from 'lucide-react';

interface ImageEditorProps {
  onBackToHome: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ onBackToHome }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError("Please upload a valid image file.");
      return;
    }
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setResultImage(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;
    setLoading(true);
    setError(null);
    try {
      const generatedBase64 = await editImageWithGemini(selectedImage, mimeType, prompt);
      setResultImage(`data:image/png;base64,${generatedBase64}`);
    } catch (err) {
      setError("Unable to process image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-greige p-6 pt-12 animate-fade-in flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-2xl mb-10 flex items-center justify-between">
         <button onClick={onBackToHome} className="p-2 hover:bg-gray-100 transition rounded-sm">
             <ArrowLeft className="w-5 h-5 text-gray-600" />
         </button>
         <h2 className="text-xl font-serif text-rich-black tracking-wide">AI Studio</h2>
         <div className="w-9"></div> {/* Spacer */}
      </div>

      <div className="w-full max-w-2xl">
        {!selectedImage ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border border-gray-300 hover:border-champagne-gold transition-colors duration-300 h-80 flex flex-col items-center justify-center cursor-pointer bg-white"
          >
            <div className="w-12 h-12 border border-gray-200 flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-gray-400" />
            </div>
            <p className="font-serif text-rich-black text-lg mb-1">Upload Photo</p>
            <p className="text-xs text-gray-400 font-sans tracking-wide">JPG, PNG SUPPORTED</p>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Image Compare / Result */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 bg-white">
              <div className="relative group border-b md:border-b-0 md:border-r border-gray-200 aspect-square overflow-hidden">
                <img src={selectedImage} alt="Original" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] tracking-widest uppercase">Original</div>
                <button 
                    onClick={() => {setSelectedImage(null); setResultImage(null);}}
                    className="absolute top-4 right-4 bg-rich-black text-white px-3 py-1 text-[10px] tracking-widest uppercase hover:bg-champagne-gold transition-colors"
                >
                    Reset
                </button>
              </div>
              
              <div className="relative aspect-square flex items-center justify-center bg-gray-50 overflow-hidden">
                {resultImage ? (
                   <img src={resultImage} alt="Edited" className="w-full h-full object-cover animate-fade-in" />
                ) : (
                   <div className="text-center px-6">
                        {loading ? (
                            <>
                                <Loader2 className="w-6 h-6 text-champagne-gold animate-spin mx-auto mb-4" />
                                <p className="text-xs text-gray-500 tracking-widest">GEMINI IS THINKING...</p>
                            </>
                        ) : (
                            <p className="text-xs text-gray-400 tracking-widest">PREVIEW AREA</p>
                        )}
                   </div>
                )}
                {resultImage && (
                    <div className="absolute top-4 left-4 bg-champagne-gold text-white px-3 py-1 text-[10px] tracking-widest uppercase">Edited</div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-6">
                <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-3">Prompt</label>
                    <div className="flex gap-0 border border-rich-black">
                        <input 
                            type="text" 
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Describe the change (e.g. Add snow)"
                            className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none font-serif placeholder-gray-400"
                        />
                        <button 
                            onClick={handleGenerate}
                            disabled={loading || !prompt}
                            className="bg-rich-black text-white px-6 py-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Wand2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Suggestions */}
                <div className="flex flex-wrap gap-2">
                    {['Make it snowy', 'Add vintage filter', 'Golden hour lighting', 'Cyberpunk style'].map(suggestion => (
                        <button 
                            key={suggestion}
                            onClick={() => setPrompt(suggestion)}
                            className="text-[10px] uppercase tracking-wide border border-gray-200 px-3 py-2 hover:border-champagne-gold hover:text-champagne-gold transition-colors"
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>

                {error && <p className="text-red-800 text-xs bg-red-50 p-3">{error}</p>}
                
                {resultImage && (
                    <div className="flex gap-4 pt-4">
                        <a 
                            href={resultImage} 
                            download="high-brand-fortune.png"
                            className="flex-1 flex items-center justify-center gap-2 py-3 border border-rich-black text-rich-black hover:bg-rich-black hover:text-white transition-colors text-xs uppercase tracking-widest"
                        >
                            <Download className="w-4 h-4" /> Save
                        </a>
                        <button 
                             onClick={() => alert("Please share via the Reward screen for now.")}
                             className="flex-1 flex items-center justify-center gap-2 py-3 bg-champagne-gold text-white hover:bg-[#c29d2b] transition-colors text-xs uppercase tracking-widest"
                        >
                            <Share2 className="w-4 h-4" /> Share
                        </button>
                    </div>
                )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageEditor;