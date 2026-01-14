
import React from 'react';
import { Upload, Palette, Layers, Box } from 'lucide-react';
import { MockupSettings, RingColor } from '../types';

interface ControlsProps {
  settings: MockupSettings;
  onUpdate: (newSettings: Partial<MockupSettings>) => void;
}

const Controls: React.FC<ControlsProps> = ({ settings, onUpdate }) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, side: 'front' | 'back') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ [side === 'front' ? 'frontCover' : 'backCover']: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const ringColors: { label: string; value: RingColor; color: string }[] = [
    { label: 'Prata', value: 'silver', color: 'bg-slate-300' },
    { label: 'Ouro', value: 'gold', color: 'bg-amber-400' },
    { label: 'Preto', value: 'black', color: 'bg-slate-900' },
    { label: 'Cobre', value: 'copper', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Upload Section */}
      <section>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Upload size={14} />
          Upload de Arquivos
        </h3>
        
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Capa Frontal</label>
            <div className="relative group cursor-pointer">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => handleFileUpload(e, 'front')}
                className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer" 
              />
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 transition-all group-hover:border-indigo-400 group-hover:bg-indigo-50/50 flex flex-col items-center gap-2">
                <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-white transition-colors">
                  <Upload size={20} className="text-slate-400 group-hover:text-indigo-600" />
                </div>
                <span className="text-xs text-slate-500 group-hover:text-indigo-700">Clique para carregar</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Contra Capa (Traseira)</label>
            <div className="relative group cursor-pointer">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => handleFileUpload(e, 'back')}
                className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer" 
              />
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 transition-all group-hover:border-indigo-400 group-hover:bg-indigo-50/50 flex flex-col items-center gap-2">
                <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-white transition-colors">
                  <Upload size={20} className="text-slate-400 group-hover:text-indigo-600" />
                </div>
                <span className="text-xs text-slate-500 group-hover:text-indigo-700">Clique para carregar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Style Section */}
      <section>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Palette size={14} />
          Estilo do Wire-O
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {ringColors.map((rc) => (
            <button
              key={rc.value}
              onClick={() => onUpdate({ ringColor: rc.value })}
              className={`group flex flex-col items-center gap-2 transition-all p-2 rounded-xl border ${
                settings.ringColor === rc.value 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-slate-100 hover:border-slate-200 bg-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-full shadow-inner ${rc.color} border border-white/20 transition-transform group-hover:scale-110`}></div>
              <span className={`text-[10px] font-bold ${settings.ringColor === rc.value ? 'text-indigo-600' : 'text-slate-500'}`}>
                {rc.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Layout Options */}
      <section>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Layers size={14} />
          Configurações Extras
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <p className="text-sm font-semibold text-slate-800">Espelhamento</p>
              <p className="text-xs text-slate-500">Inverte as capas no mockup</p>
            </div>
            <button 
              onClick={() => onUpdate({ isFlipped: !settings.isFlipped })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                settings.isFlipped ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.isFlipped ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
               <label className="text-sm font-medium text-slate-700">Cor da Lombada</label>
               <span className="text-xs font-mono text-slate-400">{settings.spineColor}</span>
            </div>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={settings.spineColor}
                onChange={(e) => onUpdate({ spineColor: e.target.value })}
                className="w-10 h-10 rounded-lg overflow-hidden cursor-pointer border-none p-0 bg-transparent"
              />
              <div className="flex-1 flex gap-2">
                {['#1e293b', '#4f46e5', '#ef4444', '#10b981'].map(c => (
                  <button 
                    key={c}
                    onClick={() => onUpdate({ spineColor: c })}
                    className="w-8 h-8 rounded-lg border border-white shadow-sm transition-transform hover:scale-110"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Controls;
