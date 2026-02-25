import type { TileDefinition } from '../types';

export const TILE_DEFINITIONS: TileDefinition[] = [
  {
    id: 'forest',
    name: 'Forest',
    spriteKey: 'tile-forest',
    description: 'A dense forest that produces wood over time.',
    buildCost: [{ resourceId: 'food', amount: 5 }],
    produces: [{ resourceId: 'wood', amountPerTick: 3 }],
    size: { width: 1, height: 1 },
  },
  {
    id: 'farm',
    name: 'Farm',
    spriteKey: 'tile-farm',
    description: 'Fertile farmland that grows food for your settlement.',
    buildCost: [
      { resourceId: 'wood', amount: 10 },
    ],
    produces: [{ resourceId: 'food', amountPerTick: 4 }],
    size: { width: 1, height: 1 },
  },
  {
    id: 'mine',
    name: 'Mine',
    spriteKey: 'tile-mine',
    description: 'An excavation site that extracts stone from the earth.',
    buildCost: [
      { resourceId: 'wood', amount: 15 },
      { resourceId: 'food', amount: 10 },
    ],
    produces: [{ resourceId: 'stone', amountPerTick: 2 }],
    size: { width: 1, height: 1 },
  },
  {
    id: 'house',
    name: 'House',
    spriteKey: 'tile-house',
    description: 'A dwelling that increases your settlement capacity.',
    buildCost: [
      { resourceId: 'wood', amount: 20 },
      { resourceId: 'stone', amount: 10 },
    ],
    size: { width: 1, height: 1 },
  },
  {
    id: 'market',
    name: 'Market',
    spriteKey: 'tile-market',
    description: 'A trading post that generates gold from commerce.',
    buildCost: [
      { resourceId: 'wood', amount: 25 },
      { resourceId: 'stone', amount: 15 },
      { resourceId: 'food', amount: 10 },
    ],
    produces: [{ resourceId: 'gold', amountPerTick: 1 }],
    size: { width: 1, height: 1 },
  },
];
