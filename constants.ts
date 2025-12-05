import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Github, 
  Youtube, 
  Dribbble, 
  Mail, 
  Globe,
  Music,
  MapPin,
  Facebook,
  ArrowUpRight,
  Code2
} from 'lucide-react';
import { SocialLink, SocialPlatform } from './types';

export const USER_PROFILE = {
  name: "FERNCUBE TECH",
  role: "SOFTWARE SOLUTIONS",
  bio: "Innovative software company transforming ideas into digital reality. We specialize in cutting-edge web and mobile applications.",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400", 
  location: "Worldwide",
  status: "Open for Projects"
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'portfolio',
    platform: SocialPlatform.Website,
    username: 'Our Portfolio',
    url: 'https://ferncube.vercel.app/',
    icon: Globe,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
    variant: 'image',
    backgroundImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000', // Tech/Dashboard image
    description: "Explore our latest projects and success stories.",
    buttonText: "Visit Site"
  },
  {
    id: 'instagram',
    platform: SocialPlatform.Instagram,
    username: '@ferncube',
    url: 'https://www.instagram.com/ferncube?utm_source=ig_web_button_share_sheet&igsh=MTgyZDl4bjdyd2o3ag==',
    icon: Instagram,
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-2',
    variant: 'image',
    backgroundImage: 'https://images.unsplash.com/photo-1611262588024-d12430b98169?auto=format&fit=crop&q=80&w=600', // Instagram themed image
    stats: "Follow Us"
  },
  {
    id: 'facebook',
    platform: SocialPlatform.Facebook,
    username: 'Ferncube Tech',
    url: 'https://www.facebook.com/share/17VAm8Bt8E/',
    icon: Facebook,
    colSpan: 'md:col-span-1',
    variant: 'simple',
    description: "Join our community",
    gradient: "from-blue-900/40 to-black"
  },
  {
    id: 'github',
    platform: SocialPlatform.GitHub,
    username: 'ferncubetech',
    url: 'https://github.com/ferncubetech',
    icon: Github,
    colSpan: 'md:col-span-1',
    variant: 'widget-github',
    meta: {
      repoName: "ferncube-projects"
    },
    stats: "Active",
    gradient: "from-neutral-900 to-black"
  },
  {
    id: 'mail',
    platform: SocialPlatform.Email,
    username: 'ferncubetech@gmail.com',
    url: 'mailto:ferncubetech@gmail.com',
    icon: Mail,
    colSpan: 'md:col-span-2',
    variant: 'large-text',
    description: "Have a project in mind? Let's build it together.",
    buttonText: "Contact Us"
  },
  {
    id: 'services',
    platform: SocialPlatform.Website, // Using Website icon for generic service block
    username: 'Our Expertise',
    url: 'https://ferncube.vercel.app/',
    icon: Code2,
    colSpan: 'md:col-span-2',
    variant: 'simple',
    description: "Full Stack Development • Mobile Apps • UI/UX Design • Cloud Solutions",
    gradient: "from-emerald-900/20 to-black"
  }
];