import { LucideIcon } from 'lucide-react';

export enum SocialPlatform {
  Instagram = 'Instagram',
  Twitter = 'Twitter',
  Facebook = 'Facebook',
  LinkedIn = 'LinkedIn',
  GitHub = 'GitHub',
  YouTube = 'YouTube',
  Dribbble = 'Dribbble',
  Spotify = 'Spotify',
  Email = 'Email',
  Website = 'Website',
  Map = 'Map'
}

export type CardVariant = 'simple' | 'image' | 'widget-spotify' | 'widget-github' | 'widget-twitter' | 'large-text';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  username: string;
  url: string;
  icon: LucideIcon;
  
  // Design Layout
  colSpan?: string; // e.g., 'md:col-span-2'
  rowSpan?: string; // e.g., 'md:row-span-2'
  variant: CardVariant;
  
  // Visuals
  gradient?: string; 
  backgroundImage?: string;
  
  // Content
  description?: string;
  stats?: string;
  buttonText?: string;
  
  // Specific Data for Widgets
  meta?: {
    trackName?: string;
    artist?: string;
    tweetContent?: string;
    repoName?: string;
    location?: string;
  }
}