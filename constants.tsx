
import React from 'react';
import { Camera, Drone, Maximize } from 'lucide-react';
import { Service, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: 'fpv',
    title: 'Video Drone FPV',
    description: 'Tomas cinemáticas de precisión controlada y proximidad técnica que desafían la gravedad. Perfecto para capturar espacios complejos con total dominio.',
    image: 'https://images.unsplash.com/photo-1473960104312-30e38d419a58?auto=format&fit=crop&q=80&w=1200',
    icon: 'Drone'
  },
  {
    id: '360',
    title: 'Fotografía 360°',
    description: 'Experiencias inmersivas que permiten a tus clientes explorar cada rincón. Ideal para hoteles, museos y bienes raíces.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200',
    icon: 'Maximize'
  },
  {
    id: 'pro-photo',
    title: 'Fotografía Profesional',
    description: 'Capturamos la esencia de tu marca con iluminación y composición de vanguardia. Retrato, producto y arquitectura.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200',
    icon: 'Camera'
  }
];

export const PORTFOLIO: Project[] = [
  { id: 1, title: 'Residencia de Lujo', category: 'Arquitectura', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Trayectoria FPV', category: 'FPV', imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Retrato de Autor', category: 'Fotografía', imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Tour Inmersivo', category: '360', imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Dinámica Urbana', category: 'FPV', imageUrl: 'https://images.unsplash.com/photo-1473960104312-30e38d419a58?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Composición Técnica', category: 'Arquitectura', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
];

export const NavItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Selección', href: '#seleccion' },
  { label: 'Sobre UNAVISTA', href: '#sobre-nosotros' },
];
