
import React from 'react';
import { TemplateId } from '../types';
import { LayoutTemplate, CheckCircle2 } from 'lucide-react';

interface TemplateSelectorProps {
  selectedId: TemplateId;
  onSelect: (id: TemplateId) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selectedId, onSelect }) => {
  const templates: { id: TemplateId; label: string; preview: React.ReactNode }[] = [
    {
      id: 'modern',
      label: 'مدرن',
      preview: (
        <div className="w-full h-full bg-gradient-to-br from-purple-900 to-pink-900 relative overflow-hidden">
          <div className="absolute top-2 left-2 right-2 h-2 bg-white/20 rounded-full" />
          <div className="absolute bottom-2 left-2 w-8 h-8 rounded-full bg-pink-500 border-2 border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-slate-800/50 backdrop-blur rounded-xl border border-white/30" />
        </div>
      ),
    },
    {
      id: 'minimal',
      label: 'مینیمال',
      preview: (
        <div className="w-full h-full bg-slate-800 relative flex flex-col items-center justify-center p-2">
          <div className="w-16 h-20 bg-slate-600 rounded-lg mb-2" />
          <div className="w-12 h-1 bg-slate-500 rounded-full" />
        </div>
      ),
    },
    {
      id: 'bold',
      label: 'جسورانه',
      preview: (
        <div className="w-full h-full bg-slate-900 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1/2 bg-yellow-500 -rotate-12 scale-150 origin-top-right opacity-80" />
          <div className="absolute bottom-2 right-2 w-10 h-10 bg-white rounded-full border-4 border-slate-900 z-10 flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45" />
          </div>
          <div className="absolute inset-2 border-2 border-white/20 z-0" />
        </div>
      ),
    },
    {
      id: 'luxury',
      label: 'لاکچری',
      preview: (
        <div className="w-full h-full bg-slate-950 relative border border-yellow-600/30 flex flex-col items-center justify-center">
           <div className="absolute inset-1 border border-yellow-500/50" />
           <div className="w-8 h-8 rotate-45 border border-yellow-400 mb-1" />
           <div className="w-16 h-0.5 bg-yellow-600" />
        </div>
      )
    },
    {
      id: 'cyber',
      label: 'سایبری',
      preview: (
        <div className="w-full h-full bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[1px] bg-cyan-500/20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-2 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        </div>
      )
    },
    {
      id: 'nature',
      label: 'طبیعت',
      preview: (
        <div className="w-full h-full bg-emerald-900 relative overflow-hidden flex items-center justify-center">
           <div className="absolute inset-0 bg-green-500/20 rounded-full scale-150 blur-sm" />
           <div className="w-12 h-12 bg-white/20 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] border border-emerald-400" />
           <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-400 rounded-full" />
        </div>
      )
    },
    {
      id: 'fashion',
      label: 'فشن',
      preview: (
        <div className="w-full h-full bg-neutral-200 relative p-2 flex items-center justify-center">
           <div className="w-14 h-16 bg-white shadow-md rotate-[-5deg] p-1 pb-4 flex items-start justify-center">
              <div className="w-full h-10 bg-neutral-300" />
           </div>
        </div>
      )
    },
    {
      id: 'abstract',
      label: 'انتزاعی',
      preview: (
        <div className="w-full h-full bg-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-600 -skew-y-12 origin-top-left" />
           <div className="absolute bottom-2 right-2 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white" />
           <div className="absolute top-4 left-4 w-4 h-4 bg-pink-500 rotate-45" />
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
        <LayoutTemplate className="w-4 h-4 text-pink-400" />
        انتخاب قالب
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            className={`group relative flex flex-col items-center gap-2 p-2 rounded-xl border-2 transition-all duration-200 transform hover:scale-[1.03] active:scale-95 ${
              selectedId === template.id
                ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_15px_rgba(236,72,153,0.2)]'
                : 'border-slate-700 bg-slate-950 hover:border-slate-500 hover:bg-slate-900 hover:shadow-lg'
            }`}
          >
            {selectedId === template.id && (
              <div className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full p-0.5 shadow-lg z-10 animate-in zoom-in duration-200">
                <CheckCircle2 className="w-3 h-3" />
              </div>
            )}
            
            <div className={`w-full aspect-[9/16] rounded-lg border overflow-hidden transition-all duration-300 ${
               selectedId === template.id ? 'border-pink-500/50' : 'border-slate-600/50 group-hover:border-slate-400'
            }`}>
              {template.preview}
            </div>
            <span className={`text-[10px] font-medium transition-colors ${
              selectedId === template.id ? 'text-pink-400' : 'text-slate-400 group-hover:text-slate-200'
            }`}>
              {template.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
