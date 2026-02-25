import type { ResourceDefinition } from '../types';

export const RESOURCE_DEFINITIONS: ResourceDefinition[] = [
  {
    id: 'wood',
    name: 'Wood',
    icon: 'icon-wood',
    color: 0x8b5a2b,
    maxStorage: 500,
    startingAmount: 50,
  },
  {
    id: 'food',
    name: 'Food',
    icon: 'icon-food',
    color: 0xff6347,
    maxStorage: 500,
    startingAmount: 30,
  },
  {
    id: 'stone',
    name: 'Stone',
    icon: 'icon-stone',
    color: 0xa9a9a9,
    maxStorage: 300,
    startingAmount: 20,
  },
  {
    id: 'gold',
    name: 'Gold',
    icon: 'icon-gold',
    color: 0xffd700,
    maxStorage: 200,
    startingAmount: 10,
  },
];
