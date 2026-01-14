
import React, { useState, useCallback } from 'react';
import { Settings, Image as ImageIcon, Sparkles, BookOpen, RotateCcw, Download, Share2 } from 'lucide-react';
import Agenda3D from './components/Agenda3D';
import Controls from './components/Controls';
import { MockupSettings } from './types';
import { GoogleGenAI } from '@google/genai';

const App: React.FC = () => {
  const [settings, setSettings] = useState<MockupSettings>({
    frontCover: 'https://picsum.photos/seed/agendafront/800/1200',
    backCover: 'https://picsum.photos/seed/agendaback/800/1200',
    ringColor: 'silver',
    spineColor: '#1e293b',
    isFlipped: false,
    angle: 15,
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const updateSettings = useCallback((newSettings: Partial<MockupSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const handleAIAnalysis = async () => {
    if (!settings.frontCover) return;
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            text: "Analise esta capa de agenda e sugira uma paleta de cores complementar, dicas de tipografia e melhorias de design. Responda em Português de forma criativa e profissional."
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: settings.frontCover.split(',')[1] || '' // Simplified for demo; would need real base64
            }
          }
        ].filter(p => (p as any).inlineData?.data !== '' || (p as any).text) as any
      });
      
      setAiAnalysis(response.text || "Não foi possível gerar a análise no momento.");
    } catch (error) {
      console.error("AI Analysis failed", error);
      setAiAnalysis("Erro ao conectar com o Gemini. Verifique sua chave API.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <BookOpen size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Mockup Studio</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Download size={18} />
            Exportar
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
            <Share2 size={18} />
            Compartilhar
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-full lg:w-96 bg-white border-r border-slate-200 overflow-y-auto p-6 lg:h-[calc(100vh-73px)]">
          <Controls settings={settings} onUpdate={updateSettings} />
          
          <div className="mt-8 pt-8 border-t border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Sparkles size={18} className="text-indigo-600" />
                Assistente AI
              </h3>
              <button 
                onClick={handleAIAnalysis}
                disabled={isAnalyzing}
                className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all ${
                  isAnalyzing 
                    ? 'bg-slate-100 text-slate-400' 
                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                {isAnalyzing ? 'Analisando...' : 'Analisar Design'}
              </button>
            </div>
            
            {aiAnalysis ? (
              <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 leading-relaxed border border-slate-100 italic">
                {aiAnalysis}
              </div>
            ) : (
              <p className="text-sm text-slate-400 text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Aguardando upload da capa para análise...
              </p>
            )}
          </div>
        </aside>

        {/* Mockup Display */}
        <section className="flex-1 bg-slate-200 relative overflow-hidden flex items-center justify-center p-4 md:p-12">
          {/* Background Decor */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          </div>

          <div className="w-full max-w-5xl aspect-[4/3] flex flex-col items-center justify-center relative">
            <Agenda3D settings={settings} />
            
            {/* View Controls Overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border border-white/50 flex items-center gap-6">
               <div className="flex flex-col items-center gap-1">
                 <span className="text-[10px] uppercase font-bold text-slate-500">Perspectiva</span>
                 <input 
                  type="range" 
                  min="-45" 
                  max="45" 
                  value={settings.angle}
                  onChange={(e) => updateSettings({ angle: parseInt(e.target.value) })}
                  className="w-32 accent-indigo-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                 />
               </div>
               
               <div className="w-px h-8 bg-slate-300"></div>
               
               <button 
                onClick={() => updateSettings({ isFlipped: !settings.isFlipped })}
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
               >
                 <RotateCcw size={18} className={settings.isFlipped ? 'rotate-180' : ''} />
                 Virar Agenda
               </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
