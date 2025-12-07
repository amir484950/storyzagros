import React, { useState, useRef, useLayoutEffect } from 'react';
import { StoryData } from './types';
import StoryPreview from './components/StoryPreview';
import EditorPanel from './components/EditorPanel';
import * as htmlToImage from 'html-to-image';

const INITIAL_DATA: StoryData = {
  templateId: 'modern',
  title: 'فلزیاب دئوس 2',
  subtitle: 'دریافت قیمت کلمه فرانسه',
  badgeText: 'قیمت عالی با تخفیف ویژه',
  phoneNumber: '09370469212',
  imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop',
  
  imageZoom: 1,
  imageX: 0,
  imageY: 0,
  imageContainerScale: 1,

  accentColor: '#db2777', // Pink-600
  backgroundColor: '#1a1825', // Dark purple/black
  backgroundType: 'solid',
  backgroundImage: '',
  backgroundGradientStart: '#1a1825',
  backgroundGradientEnd: '#000000',
  backgroundGradientDirection: 'to bottom',
  textColor: '#ffffff',
};

const App: React.FC = () => {
  const [data, setData] = useState<StoryData>(INITIAL_DATA);
  const storyRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.1);

  // Robust scaling logic using ResizeObserver
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const updateScale = () => {
        const parent = containerRef.current;
        if (!parent) return;
        const { width, height } = parent.getBoundingClientRect();
        
        // Add small padding to prevent touching edges
        const padding = 24; 
        const availableW = width - padding;
        const availableH = height - padding;

        if (availableW <= 0 || availableH <= 0) return;

        const scaleW = availableW / 1080;
        const scaleH = availableH / 1920;

        // Contain strategy: fit the whole 1080x1920 box into available space
        let s = Math.min(scaleW, scaleH);
        
        // Optional: Cap scale at 1 to prevent pixelation on very large screens
        if (s > 1) s = 1;
        
        setScale(s);
    };

    const observer = new ResizeObserver(updateScale);
    observer.observe(containerRef.current);
    
    // Initial calculation
    updateScale();

    return () => observer.disconnect();
  }, []);

  const handleDownload = async () => {
    if (!storyRef.current) return;

    try {
      // Capture at full resolution
      const dataUrl = await htmlToImage.toPng(storyRef.current, {
        quality: 1.0,
        width: 1080,
        height: 1920,
        pixelRatio: 1,
      });

      const link = document.createElement('a');
      link.download = `story-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Download failed', error);
      alert('خطا در دانلود تصویر');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full bg-slate-950 overflow-hidden font-sans" dir="rtl">
       
       {/* Editor Panel - Right Side (in RTL) */}
       <div className="h-[45vh] lg:h-full w-full lg:w-[420px] relative z-20 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex-shrink-0 order-1">
         <EditorPanel 
           data={data} 
           onChange={setData} 
           onDownload={handleDownload} 
         />
      </div>

      {/* Preview Area - Left Side (in RTL) */}
      <div className="flex-1 relative h-full flex flex-col bg-slate-900 overflow-hidden order-2">
        <div 
          ref={containerRef}
          className="w-full h-full flex items-center justify-center bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px]"
        >
           {/* 
             We use a wrapper with fixed 1080x1920 dimensions and scale it down.
             This ensures the layout engine always sees the correct aspect ratio.
           */}
           <div 
             className="relative shadow-2xl transition-transform duration-100 ease-out origin-center"
             style={{
               width: '1080px',
               height: '1920px',
               transform: `scale(${scale})`,
             }}
           >
              <StoryPreview 
                ref={storyRef} 
                data={data} 
              />
           </div>
        </div>
      </div>

    </div>
  );
};

export default App;