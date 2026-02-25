import Phaser from 'phaser';
import { TILE_DEFINITIONS } from '../data/tiles';
import { GameEvents, type PlacedTile, type TileDefinition } from '../types';
import type { ResourceManager } from './ResourceManager';

export class TileManager {
  private scene: Phaser.Scene;
  private resourceManager: ResourceManager;
  private placedTiles: PlacedTile[] = [];
  private grid: (string | null)[][];
  private selectedTileId: string | null = null;
  private nextTileInstanceId = 1;

  constructor(scene: Phaser.Scene, resourceManager: ResourceManager, cols = 10, rows = 8) {
    this.scene = scene;
    this.resourceManager = resourceManager;
    this.grid = Array.from({ length: rows }, () => Array(cols).fill(null));
  }

  getDefinitions(): TileDefinition[] {
    return TILE_DEFINITIONS;
  }

  getTileDefinition(id: string): TileDefinition | undefined {
    return TILE_DEFINITIONS.find((t) => t.id === id);
  }

  selectTile(tileId: string | null): void {
    this.selectedTileId = tileId;
  }

  getSelectedTileId(): string | null {
    return this.selectedTileId;
  }

  isOccupied(gridX: number, gridY: number): boolean {
    return this.grid[gridY]?.[gridX] !== null && this.grid[gridY]?.[gridX] !== undefined;
  }

  placeTile(tileDefId: string, gridX: number, gridY: number): PlacedTile | null {
    const tileDef = this.getTileDefinition(tileDefId);
    if (!tileDef) return null;

    // Check bounds
    if (gridY < 0 || gridY >= this.grid.length) return null;
    if (gridX < 0 || gridX >= this.grid[0].length) return null;

    // Check not occupied
    if (this.isOccupied(gridX, gridY)) return null;

    // Check cost
    if (!this.resourceManager.spend(tileDef.buildCost)) return null;

    const placed: PlacedTile = {
      id: `tile_${this.nextTileInstanceId++}`,
      tileDefId,
      gridX,
      gridY,
      placedAt: Date.now(),
    };

    this.placedTiles.push(placed);
    this.grid[gridY][gridX] = placed.id;

    this.scene.events.emit(GameEvents.TILE_PLACED, placed);
    return placed;
  }

  removeTile(gridX: number, gridY: number): boolean {
    const tileId = this.grid[gridY]?.[gridX];
    if (!tileId) return false;

    this.placedTiles = this.placedTiles.filter((t) => t.id !== tileId);
    this.grid[gridY][gridX] = null;

    this.scene.events.emit(GameEvents.TILE_REMOVED, { gridX, gridY });
    return true;
  }

  processTick(): void {
    for (const placed of this.placedTiles) {
      const tileDef = this.getTileDefinition(placed.tileDefId);
      if (!tileDef?.produces) continue;

      for (const production of tileDef.produces) {
        this.resourceManager.add(production.resourceId, production.amountPerTick);
      }
    }
  }

  getPlacedTiles(): PlacedTile[] {
    return [...this.placedTiles];
  }
}
