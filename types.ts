
export type TemplateId = 'modern' | 'minimal' | 'bold' | 'luxury' | 'cyber' | 'nature' | 'fashion' | 'abstract';

export interface StoryData {
  templateId: TemplateId;
  title: string;
  subtitle: string;
  badgeText: string;
  phoneNumber: string;
  imageUrl: string;
  
  // Image Manipulation
  imageZoom: number; // Scale factor, default 1
  imageX: number; // Translate X in %, default 0
  imageY: number; // Translate Y in %, default 0
  
  // Frame Manipulation
  imageContainerScale: number; // Scale of the image container/frame, default 1

  accentColor: string; // The pink/magenta color
  backgroundColor: string; // The solid background color
  backgroundType: 'solid' | 'gradient' | 'image'; // Type of background
  backgroundImage?: string; // Custom background image
  backgroundGradientStart: string;
  backgroundGradientEnd: string;
  backgroundGradientDirection: string;
  textColor: string;
}

export interface AIResponse {
  title: string;
  subtitle: string;
  badgeText: string;
}