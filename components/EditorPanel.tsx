import React, { useState, useRef, useEffect } from 'react';
import { StoryData, TemplateId } from '../types';
import { Wand2, Upload, Download, Type, Phone, Palette, Image as ImageIcon, Loader2, LayoutTemplate, ArrowRight, ArrowDown, ArrowDownRight, ArrowDownLeft, MoveHorizontal, MoveVertical, Search, RotateCcw, BoxSelect } from 'lucide-react';
import { generateMarketingCopy } from '../services/geminiService';
import TemplateSelector from './TemplateSelector';

interface EditorPanelProps {
  data: StoryData;
  onChange: (newData: StoryData) => void;
  onDownload: () => void;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ data, onChange, onDownload }) => {
  const [promptProduct, setPromptProduct] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Keep a ref to data to avoid stale closures in async callbacks
  const dataRef = useRef(data);
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const handleInputChange = (field: keyof StoryData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Use ref to get the absolute latest state
        const newData = { ...dataRef.current, imageUrl: reader.result as string };
        onChange(newData);
      };
      reader.readAsDataURL(file);
    }
    // Allow re-uploading the same file
    e.target.value = '';
  };

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
         onChange({ ...dataRef.current, backgroundImage: reader.result as string, backgroundType: 'image' });
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handleAIGenerate = async () => {
    if (!promptProduct) return;
    setIsGenerating(true);
    try {
      const result = await generateMarketingCopy(promptProduct);
      onChange({
        ...data,
        title: result.title,
        subtitle: result.subtitle,
        badgeText: result.badgeText
      });
    } catch (e) {
      console.error(e);
      alert('خطا در تولید متن هوشمند. لطفا دوباره تلاش کنید.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full lg:w-[400px] h-full bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl z-50 overflow-hidden">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-900">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Palette className="w-5 h-5 text-pink-500 animate-pulse" />
          تنظیمات قالب
        </h2>
        <p className="text-slate-400 text-xs mt-1">طراحی استوری اینستاگرام</p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">

        {/* Templates Selection Component */}
        <TemplateSelector 
          selectedId={data.templateId} 
          onSelect={(id) => handleInputChange('templateId', id)} 
        />
        
        {/* AI Generator Section */}
        <div className="bg-slate-800/50 p-4 rounded-xl border border-pink-500/20 transition-all hover:border-pink-500/40 hover:shadow-lg hover:shadow-pink-500/5">
          <label className="text-xs font-semibold text-pink-400 mb-2 block flex items-center gap-2">
            <Wand2 className="w-3 h-3" />
            تولید محتوا با هوش مصنوعی
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="نام محصول را وارد کنید..." 
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors"
              value={promptProduct}
              onChange={(e) => setPromptProduct(e.target.value)}
            />
            <button 
              onClick={handleAIGenerate}
              disabled={isGenerating || !promptProduct}
              className="bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-pink-500/20"
              title="تولید خودکار"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Text Fields */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Type className="w-4 h-4" />
            متن‌ها
          </h3>
          
          <div className="space-y-1">
            <label className="text-xs text-slate-500">عنوان اصلی</label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-all focus:shadow-[0_0_10px_rgba(59,130,246,0.2)]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">زیرعنوان (دعوت به اقدام)</label>
            <input
              type="text"
              value={data.subtitle}
              onChange={(e) => handleInputChange('subtitle', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-all focus:shadow-[0_0_10px_rgba(59,130,246,0.2)]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-500">متن بج/تگ (تخفیف)</label>
            <input
              type="text"
              value={data.badgeText}
              onChange={(e) => handleInputChange('badgeText', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-all focus:shadow-[0_0_10px_rgba(59,130,246,0.2)]"
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
           <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Phone className="w-4 h-4" />
            اطلاعات تماس
          </h3>
          <div className="space-y-1">
            <label className="text-xs text-slate-500">شماره تماس</label>
            <input
              type="text"
              dir="ltr"
              value={data.phoneNumber}
              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono text-left focus:outline-none focus:border-blue-500 transition-all focus:shadow-[0_0_10px_rgba(59,130,246,0.2)]"
            />
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-4">
           <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            تصویر محصول
          </h3>
          <div className="relative group cursor-pointer transform transition-transform hover:scale-[1.01] active:scale-[0.99]">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div className="w-full h-40 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-950 group-hover:border-pink-500 transition-colors relative overflow-hidden group-hover:bg-slate-900">
               {/* Preview Background */}
               {data.imageUrl && (
                 <div className="absolute inset-0 z-0 opacity-30">
                    <img src={data.imageUrl} alt="preview" className="w-full h-full object-cover blur-sm" />
                 </div>
               )}
              <div className="relative z-10 flex flex-col items-center">
                 <Upload className="w-8 h-8 text-slate-500 mb-2 group-hover:text-pink-500 transition-colors transform group-hover:-translate-y-1 duration-200" />
                 <span className="text-xs text-slate-400 group-hover:text-slate-300">برای تغییر تصویر کلیک کنید</span>
                 <span className="text-xs text-slate-600 mt-1">پشتیبانی از JPG, PNG</span>
              </div>
            </div>
          </div>

          {/* Image Zoom & Pan Controls */}
          <div className="space-y-3 pt-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-400 font-medium">تنظیم موقعیت تصویر</label>
              <button 
                onClick={() => onChange({...data, imageZoom: 1, imageX: 0, imageY: 0, imageContainerScale: 1})}
                className="text-[10px] flex items-center gap-1 text-pink-400 hover:text-pink-300 hover:bg-pink-900/20 px-2 py-1 rounded transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                بازنشانی
              </button>
            </div>
            
            {/* Container Scale */}
            <div className="flex items-center gap-3">
              <BoxSelect className="w-4 h-4 text-slate-500" />
              <div className="flex-1 space-y-1">
                <label className="text-[10px] text-slate-500 block">اندازه قاب تصویر</label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="1.5" 
                  step="0.05" 
                  value={data.imageContainerScale || 1}
                  onChange={(e) => handleInputChange('imageContainerScale', parseFloat(e.target.value))}
                  className="w-full accent-pink-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer hover:bg-slate-600 block"
                />
              </div>
            </div>

            {/* Zoom */}
            <div className="flex items-center gap-3 mt-2">
              <Search className="w-4 h-4 text-slate-500" />
              
              <div className="flex-1 relative group">
                {/* Tooltip */}
                <div 
                  className="absolute bottom-full mb-2 -translate-x-1/2 bg-pink-600 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg whitespace-nowrap"
                  style={{ 
                    left: `${((data.imageZoom - 0.5) / 2.5) * 100}%`
                  }}
                >
                  {Math.round(data.imageZoom * 100)}%
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-pink-600 rotate-45"></div>
                </div>

                <input 
                  type="range" 
                  min="0.5" 
                  max="3" 
                  step="0.1" 
                  value={data.imageZoom}
                  onChange={(e) => handleInputChange('imageZoom', parseFloat(e.target.value))}
                  className="w-full accent-pink-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer hover:bg-slate-600 block"
                />
              </div>
              
              <span className="text-[10px] w-8 text-right font-mono text-slate-400">{data.imageZoom.toFixed(1)}x</span>
            </div>

            {/* X Position */}
            <div className="flex items-center gap-3">
              <MoveHorizontal className="w-4 h-4 text-slate-500" />
              <input 
                type="range" 
                min="-100" 
                max="100" 
                value={data.imageX}
                onChange={(e) => handleInputChange('imageX', parseFloat(e.target.value))}
                className="flex-1 accent-pink-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer hover:bg-slate-600"
              />
              <span className="text-[10px] w-8 text-right font-mono text-slate-400">{Math.round(data.imageX)}%</span>
            </div>

            {/* Y Position */}
            <div className="flex items-center gap-3">
              <MoveVertical className="w-4 h-4 text-slate-500" />
              <input 
                type="range" 
                min="-100" 
                max="100" 
                value={data.imageY}
                onChange={(e) => handleInputChange('imageY', parseFloat(e.target.value))}
                className="flex-1 accent-pink-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer hover:bg-slate-600"
              />
              <span className="text-[10px] w-8 text-right font-mono text-slate-400">{Math.round(data.imageY)}%</span>
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-4">
           <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            رنگ‌بندی
          </h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-500">رنگ اصلی (اکسنت)</label>
              <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                <input
                  type="color"
                  value={data.accentColor}
                  onChange={(e) => handleInputChange('accentColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none hover:scale-110 transition-transform"
                />
                <span className="text-xs font-mono text-slate-400">{data.accentColor}</span>
              </div>
            </div>

            <div className="h-[1px] bg-slate-800 my-2"></div>
            
            <div className="space-y-3">
              <label className="text-xs text-slate-500 block">نوع پس‌زمینه</label>
              <div className="flex p-1 bg-slate-950 rounded-lg border border-slate-700">
                <button 
                  onClick={() => handleInputChange('backgroundType', 'solid')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                    data.backgroundType === 'solid' 
                    ? 'bg-slate-700 text-white shadow transform scale-105' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  تک رنگ
                </button>
                <button 
                  onClick={() => handleInputChange('backgroundType', 'gradient')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                    data.backgroundType === 'gradient' 
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow transform scale-105' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  گرادینت
                </button>
                 <button 
                  onClick={() => handleInputChange('backgroundType', 'image')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                    data.backgroundType === 'image' 
                    ? 'bg-slate-700 text-white shadow transform scale-105' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  تصویر
                </button>
              </div>

              {data.backgroundType === 'solid' && (
                <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-xs text-slate-500">رنگ پس‌زمینه</label>
                  <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                    <input
                      type="color"
                      value={data.backgroundColor}
                      onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                      className="w-8 h-8 rounded cursor-pointer bg-transparent border-none hover:scale-110 transition-transform"
                    />
                    <span className="text-xs font-mono text-slate-400">{data.backgroundColor}</span>
                  </div>
                </div>
              )}

              {data.backgroundType === 'gradient' && (
                <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="grid grid-cols-2 gap-3">
                     <div className="space-y-1">
                      <label className="text-[10px] text-slate-500">رنگ شروع</label>
                      <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                        <input
                          type="color"
                          value={data.backgroundGradientStart}
                          onChange={(e) => handleInputChange('backgroundGradientStart', e.target.value)}
                          className="w-6 h-6 rounded cursor-pointer bg-transparent border-none hover:scale-110 transition-transform"
                        />
                        <span className="text-[10px] font-mono text-slate-400 truncate">{data.backgroundGradientStart}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500">رنگ پایان</label>
                      <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                        <input
                          type="color"
                          value={data.backgroundGradientEnd}
                          onChange={(e) => handleInputChange('backgroundGradientEnd', e.target.value)}
                          className="w-6 h-6 rounded cursor-pointer bg-transparent border-none hover:scale-110 transition-transform"
                        />
                        <span className="text-[10px] font-mono text-slate-400 truncate">{data.backgroundGradientEnd}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500">جهت گرادینت</label>
                    <div className="grid grid-cols-4 gap-2">
                       {[
                         { val: 'to bottom', icon: <ArrowDown size={14} /> },
                         { val: 'to right', icon: <ArrowRight size={14} /> },
                         { val: 'to bottom right', icon: <ArrowDownRight size={14} /> },
                         { val: 'to bottom left', icon: <ArrowDownLeft size={14} /> }
                       ].map((dir) => (
                         <button
                           key={dir.val}
                           onClick={() => handleInputChange('backgroundGradientDirection', dir.val)}
                           className={`p-2 rounded-md flex items-center justify-center border transition-all duration-200 transform hover:scale-110 active:scale-95 ${
                             data.backgroundGradientDirection === dir.val
                             ? 'bg-slate-700 border-pink-500 text-pink-400'
                             : 'bg-slate-950 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                           }`}
                         >
                           {dir.icon}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              )}

              {data.backgroundType === 'image' && (
                <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-xs text-slate-500">آپلود تصویر پس‌زمینه</label>
                  <div className="relative group cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleBackgroundUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div className="w-full h-24 border-2 border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center bg-slate-950 group-hover:border-pink-500 transition-colors relative overflow-hidden">
                       {data.backgroundImage && (
                         <div className="absolute inset-0 z-0">
                            <img src={data.backgroundImage} alt="bg-preview" className="w-full h-full object-cover opacity-50" />
                         </div>
                       )}
                       <div className="relative z-10 flex flex-col items-center">
                         <ImageIcon className="w-5 h-5 text-slate-400 mb-1" />
                         <span className="text-[10px] text-slate-400">انتخاب تصویر</span>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="h-[1px] bg-slate-800 my-2"></div>

            <div className="space-y-1">
              <label className="text-xs text-slate-500">رنگ متن</label>
               <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                <input
                  type="color"
                  value={data.textColor}
                  onChange={(e) => handleInputChange('textColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none hover:scale-110 transition-transform"
                />
                <span className="text-xs font-mono text-slate-400">{data.textColor}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-slate-800 bg-slate-900 z-10">
        <button 
          onClick={onDownload}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-pink-500/30 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Download className="w-5 h-5" />
          دانلود استوری
        </button>
      </div>
    </div>
  );
};

export default EditorPanel;