import { 
  Hammer, 
  Zap, 
  Droplets, 
  Building, 
  Grid, 
  Paintbrush, 
  Ruler, 
  HardHat, 
  Home
} from 'lucide-react';
import { NavItem, Service, Stat, TeamMember, Testimonial, Project } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Obras', href: '#portfolio' },
  { label: 'Depoimentos', href: '#testimonials' },
];

export const STATS: Stat[] = [
  { value: '6+', label: 'Anos de Experiência' },
  { value: '50+', label: 'Projetos Entregues' },
  { value: '100%', label: 'Satisfação' },
];

export const SERVICES: Service[] = [
  { icon: Grid, title: 'Drywall', description: 'Instalação e manutenção de paredes e forros com acabamento impecável.' },
  { icon: Zap, title: 'Elétrica', description: 'Instalações residenciais e comerciais com total segurança normativa.' },
  { icon: Droplets, title: 'Hidráulica', description: 'Sistemas hidráulicos completos com materiais de primeira linha.' },
  { icon: Building, title: 'Fachada', description: 'Revitalização de fachadas com técnicas modernas e duráveis.' },
  { icon: Hammer, title: 'Serralheria', description: 'Design personalizado para portões, grades e estruturas metálicas.' },
  { icon: Ruler, title: 'Engenharia', description: 'Projetos estruturais, laudos técnicos e acompanhamento rigoroso.' },
  { icon: HardHat, title: 'Construção Civil', description: 'Do alicerce ao telhado, gerenciamos sua obra com maestria.' },
  { icon: Paintbrush, title: 'Pintura Premium', description: 'Acabamentos finos para ambientes internos e externos.' },
  { icon: Home, title: 'Reforma Residencial', description: 'Transformação completa do seu lar com respeito ao seu sonho.' },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Nilton S. Bispo',
    role: 'Fundador & Gerente de Obras',
    description: 'Especialista em azulejaria e elétrica. Mais de 6 anos liderando transformações com compromisso.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80'
  },
  {
    name: 'Carlos Augusto',
    role: 'Sócio & Especialista Multifuncional',
    description: 'Mestre em acabamentos, hidráulica e pintura. A garantia técnica da execução perfeita.',
    image: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?w=400&h=400&fit=crop&q=80',
    contact: '(11) 95987-7798'
  },
  {
    name: 'Eloisa A. Salinas',
    role: 'Arquiteta & Urbanista',
    description: 'Especialista em Design de Interiores e Lighting Design. Traz a estética e funcionalidade.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&q=80',
    social: '@studiolightmeisara'
  },
   {
    name: 'Arthur M. Bispo',
    role: 'Social Media & Marketing',
    description: 'Responsável por conectar nossa qualidade ao mundo digital.',
    image: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=400&h=400&fit=crop&q=80',
    social: '@bispo_arthurmorais'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "A equipe da Bispo Reforma realizou a reforma da sala de estar da minha casa, desde aplicação de massa corrida, pintura, forro em Drywall, instalação eletrica em led. Só tenho elogios a fazer em todos os aspectos, serviço de qualidade, preço justo, equipe muito gente boa e responsável, sem falar da organização e limpeza todos os dias a obra estava limpa e organizada. Meus parabéns e recomendo a todos.",
    author: "Rafael Gaion",
    type: "Reforma Completa de Sala"
  },
  {
    text: "Realizei reforma do andar superior do meu sobrado. Excelente serviço, muita técnica, limpeza e organização. Esse pessoal de obra costuma ser complicado, mas a equipe do Nilton é diferenciada! recomendo demais!",
    author: "Ricardo Morais",
    type: "Reforma de Sobrado"
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Cozinha Integrada Moderna",
    category: "Residencial",
    image: "https://i.pinimg.com/736x/4e/7e/8c/4e7e8c6b4c668e616e417ca77ef335e6.jpg"
  },
  {
    title: "Escritório Corporativo SP",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80"
  },
  {
    title: "Banheiro de Luxo",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1620625515035-ee6c7d5e04fe?w=800&q=80"
  },
  {
    title: "Fachada Comercial",
    category: "Fachada",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
  }
];