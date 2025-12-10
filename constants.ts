import { CarouselItemData } from './types';

export const DEFAULT_TOPIC = "Futuristic Vehicles";

export const INITIAL_ITEMS: CarouselItemData[] = [
  {
    id: '1',
    title: 'Neon Speeder',
    description: 'A high-velocity cybernetic bike designed for the neon-lit highways of 2077.',
    imageKeyword: 'cyberpunk bike',
    accentColor: '#00f2ff'
  },
  {
    id: '2',
    title: 'Void Cruiser',
    description: 'Luxury space yacht capable of faster-than-light travel between galaxies.',
    imageKeyword: 'spaceship',
    accentColor: '#bd00ff'
  },
  {
    id: '3',
    title: 'Terra Walker',
    description: 'All-terrain mech suit built for exploring hostile planetary surfaces.',
    imageKeyword: 'mech robot',
    accentColor: '#ffaa00'
  },
  {
    id: '4',
    title: 'Aqua Glider',
    description: 'Submersible hydrofoil that seamlessly transitions from air to ocean depths.',
    imageKeyword: 'submarine futuristic',
    accentColor: '#00ffaa'
  },
  {
    id: '5',
    title: 'Solar Sailer',
    description: 'Eco-friendly transport harnessing the power of nearby stars for propulsion.',
    imageKeyword: 'solar panel futuristic',
    accentColor: '#ffea00'
  },
  {
    id: '6',
    title: 'Quantum Roadster',
    description: 'Classic aesthetics met with quantum tunneling engine technology.',
    imageKeyword: 'supercar',
    accentColor: '#ff0055'
  }
];

export const CAROUSEL_CONFIG = {
  radius: 350, // Distance from center
  itemWidth: 260,
  itemHeight: 380,
  gap: 20
};