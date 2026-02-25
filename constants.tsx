
import { Tour, Region } from './types';

export const RIGID_TOURS: Tour[] = [
  {
    id: 'n1',
    title: 'Hanoi & Halong Bay Classic',
    description: 'Explore the bustling streets of Hanoi and cruise the emerald waters of Halong Bay.',
    region: Region.NORTH,
    duration: '5 Days',
    price: 850,
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Halong Bay Cruise', 'Hanoi Old Quarter', 'Thang Long Citadel']
  },
  {
    id: 'c1',
    title: 'Imperial Heritage Tour',
    description: 'A deep dive into the royal history of Hue and the charming ancient town of Hoi An.',
    region: Region.CENTRAL,
    duration: '6 Days',
    price: 920,
    imageUrl: 'https://images.unsplash.com/photo-1559592442-9e54238a2e07?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Imperial City of Hue', 'Hoi An Ancient Town', 'My Son Sanctuary']
  },
  {
    id: 's1',
    title: 'Mekong Delta & Saigon Pulse',
    description: 'Experience the energy of Ho Chi Minh City and the peaceful life of the Mekong waterways.',
    region: Region.SOUTH,
    duration: '4 Days',
    price: 750,
    imageUrl: 'https://images.unsplash.com/photo-1506125840744-1671672105b7?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Cu Chi Tunnels', 'Mekong River Cruise', 'Ben Thanh Market']
  },
  {
    id: 'n2',
    title: 'Sapa Trekking Adventure',
    description: 'Trek through iconic terraced rice fields and meet local ethnic minority communities.',
    region: Region.NORTH,
    duration: '4 Days',
    price: 680,
    imageUrl: 'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Fansipan Peak', 'Lao Chai Village', 'Muong Hoa Valley']
  },
  {
    id: 'c2',
    title: 'Da Nang & Ba Na Hills',
    description: 'Marvel at the Golden Bridge and enjoy the pristine beaches of Da Nang.',
    region: Region.CENTRAL,
    duration: '4 Days',
    price: 790,
    imageUrl: 'https://images.unsplash.com/photo-1582294487440-424a9198305c?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Golden Bridge', 'Marble Mountains', 'My Khe Beach']
  }
];
