import Phaser from 'phaser';
import { ResourcePanel } from '../ui/ResourcePanel';
import { TilePalette } from '../ui/TilePalette';
import type { ResourceManager } from '../systems/ResourceManager';
import type { TileManager } from '../systems/TileManager';
import { GameEvents } from '../types';

export class UIScene extends Phaser.Scene {
  private resourcePanel!: ResourcePanel;
  private tilePalette!: TilePalette;
  private resourceManager!: ResourceManager;
  private tileManager!: TileManager;

  constructor() {
    super({ key: 'UIScene' });
  }

  init(data: { resourceManager: ResourceManager; tileManager: TileManager }): void {
    this.resourceManager = data.resourceManager;
    this.tileManager = data.tileManager;
  }

  create(): void {
    const { width, height } = this.scale;

    // Resource panel at the top
    this.resourcePanel = new ResourcePanel(this, {
      x: width * 0.25,
      y: 10,
      width: width * 0.5,
      resourceManager: this.resourceManager,
    });

    // Tile palette at the bottom
    this.tilePalette = new TilePalette(this, {
      x: width * 0.1,
      y: height - 80,
      width: width * 0.8,
      tileManager: this.tileManager,
    });

    // Listen for game ticks from the parent scene
    const gameScene = this.scene.get('GameScene');
    gameScene.events.on(GameEvents.GAME_TICK, () => {
      this.resourcePanel.refresh();
    });

    // Also refresh on resource changes
    gameScene.events.on(GameEvents.RESOURCE_CHANGED, () => {
      this.resourcePanel.refresh();
    });
  }
}
