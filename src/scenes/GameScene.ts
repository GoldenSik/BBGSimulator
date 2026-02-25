import Phaser from 'phaser';
import { TILE_SIZE, GRID_COLS, GRID_ROWS, TICK_INTERVAL_MS } from '../config';
import { ResourceManager } from '../systems/ResourceManager';
import { TileManager } from '../systems/TileManager';
import { GameEvents, type PlacedTile } from '../types';

export class GameScene extends Phaser.Scene {
  private resourceManager!: ResourceManager;
  private tileManager!: TileManager;
  private gridGraphics!: Phaser.GameObjects.Graphics;
  private tickTimer!: Phaser.Time.TimerEvent;
  private gridOffsetX = 0;
  private gridOffsetY = 0;

  constructor() {
    super({ key: 'GameScene' });
  }

  create(): void {
    const { width, height } = this.scale;

    this.gridOffsetX = (width - GRID_COLS * TILE_SIZE) / 2;
    this.gridOffsetY = (height - GRID_ROWS * TILE_SIZE) / 2 + 20;

    this.resourceManager = new ResourceManager(this);
    this.tileManager = new TileManager(this, this.resourceManager);

    this.drawGrid();
    this.setupInput();
    this.startTickLoop();

    // Launch UI overlay
    this.scene.launch('UIScene', {
      resourceManager: this.resourceManager,
      tileManager: this.tileManager,
    });

    // Back button
    this.add.text(20, 20, '< Menu', {
      fontSize: '16px',
      color: '#8888bb',
    })
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.stop('UIScene');
        this.scene.start('MainMenuScene');
      });
  }

  private drawGrid(): void {
    this.gridGraphics = this.add.graphics();
    this.gridGraphics.lineStyle(1, 0x333366, 0.5);

    for (let col = 0; col <= GRID_COLS; col++) {
      const x = this.gridOffsetX + col * TILE_SIZE;
      this.gridGraphics.lineBetween(
        x, this.gridOffsetY,
        x, this.gridOffsetY + GRID_ROWS * TILE_SIZE
      );
    }

    for (let row = 0; row <= GRID_ROWS; row++) {
      const y = this.gridOffsetY + row * TILE_SIZE;
      this.gridGraphics.lineBetween(
        this.gridOffsetX, y,
        this.gridOffsetX + GRID_COLS * TILE_SIZE, y
      );
    }

    // Empty tile fill
    for (let col = 0; col < GRID_COLS; col++) {
      for (let row = 0; row < GRID_ROWS; row++) {
        const x = this.gridOffsetX + col * TILE_SIZE + TILE_SIZE / 2;
        const y = this.gridOffsetY + row * TILE_SIZE + TILE_SIZE / 2;
        this.add.image(x, y, 'tile-empty').setAlpha(0.3);
      }
    }
  }

  private setupInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const gridX = Math.floor((pointer.x - this.gridOffsetX) / TILE_SIZE);
      const gridY = Math.floor((pointer.y - this.gridOffsetY) / TILE_SIZE);

      if (gridX >= 0 && gridX < GRID_COLS && gridY >= 0 && gridY < GRID_ROWS) {
        this.handleGridClick(gridX, gridY);
      }
    });
  }

  private handleGridClick(gridX: number, gridY: number): void {
    const selectedTileId = this.tileManager.getSelectedTileId();
    if (!selectedTileId) return;

    const placed = this.tileManager.placeTile(selectedTileId, gridX, gridY);
    if (placed) {
      this.renderPlacedTile(placed);
    }
  }

  private renderPlacedTile(tile: PlacedTile): void {
    const tileDef = this.tileManager.getTileDefinition(tile.tileDefId);
    if (!tileDef) return;

    const x = this.gridOffsetX + tile.gridX * TILE_SIZE + TILE_SIZE / 2;
    const y = this.gridOffsetY + tile.gridY * TILE_SIZE + TILE_SIZE / 2;

    this.add.image(x, y, tileDef.spriteKey);
    this.add.text(x, y + TILE_SIZE / 2 - 8, tileDef.name, {
      fontSize: '9px',
      color: '#ccccee',
    }).setOrigin(0.5);
  }

  private startTickLoop(): void {
    this.tickTimer = this.time.addEvent({
      delay: TICK_INTERVAL_MS,
      callback: () => {
        this.tileManager.processTick();
        this.events.emit(GameEvents.GAME_TICK);
      },
      loop: true,
    });
  }

  shutdown(): void {
    this.tickTimer?.destroy();
  }
}
