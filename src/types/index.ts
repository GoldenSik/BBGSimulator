// ── Resource Management Types ──

export interface ResourceDefinition {
  id: string;
  name: string;
  icon: string;
  color: number;
  maxStorage: number;
  startingAmount: number;
}

export interface ResourceState {
  id: string;
  amount: number;
}

export interface ResourceCost {
  resourceId: string;
  amount: number;
}

// ── Tile Types ──

export interface TileDefinition {
  id: string;
  name: string;
  spriteKey: string;
  description: string;
  buildCost: ResourceCost[];
  produces?: ResourceProduction[];
  size: { width: number; height: number };
}

export interface ResourceProduction {
  resourceId: string;
  amountPerTick: number;
}

export interface PlacedTile {
  id: string;
  tileDefId: string;
  gridX: number;
  gridY: number;
  placedAt: number;
}

// ── Story / Adventure Types ──

export interface StoryChapter {
  id: string;
  title: string;
  nodes: StoryNode[];
  startNodeId: string;
}

export interface StoryNode {
  id: string;
  text: string;
  image?: string;
  choices: StoryChoice[];
  rewards?: ResourceCost[];
  isEnding?: boolean;
}

export interface StoryChoice {
  text: string;
  nextNodeId: string;
  requirements?: ResourceCost[];
}

// ── Game State ──

export interface GameState {
  resources: ResourceState[];
  placedTiles: PlacedTile[];
  completedStories: string[];
  currentStoryProgress: {
    chapterId: string;
    nodeId: string;
  } | null;
  lastTick: number;
}

// ── Events ──

export const GameEvents = {
  RESOURCE_CHANGED: 'resource-changed',
  TILE_PLACED: 'tile-placed',
  TILE_REMOVED: 'tile-removed',
  STORY_NODE_ENTERED: 'story-node-entered',
  STORY_CHOICE_MADE: 'story-choice-made',
  STORY_COMPLETED: 'story-completed',
  GAME_TICK: 'game-tick',
} as const;
