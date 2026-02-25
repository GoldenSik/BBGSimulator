import Phaser from 'phaser';
import type { TileManager } from '../systems/TileManager';

interface TilePaletteConfig {
  x: number;
  y: number;
  width: number;
  tileManager: TileManager;
}

export class TilePalette {
  private scene: Phaser.Scene;
  private tileManager: TileManager;
  private buttons: Map<string, Phaser.GameObjects.Image> = new Map();
  private selectedHighlight!: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, config: TilePaletteConfig) {
    this.scene = scene;
    this.tileManager = config.tileManager;
    this.create(config);
  }

  private create(config: TilePaletteConfig): void {
    const definitions = this.tileManager.getDefinitions();
    const buttonSize = 56;
    const gap = 12;
    const totalWidth = definitions.length * (buttonSize + gap) - gap;
    const startX = config.x + (config.width - totalWidth) / 2;

    // Background bar
    const bg = this.scene.add.graphics();
    bg.fillStyle(0x111122, 0.8);
    bg.fillRoundedRect(config.x - 10, config.y - 10, config.width + 20, 76, 8);

    // Selection highlight
    this.selectedHighlight = this.scene.add.graphics();

    definitions.forEach((tileDef, index) => {
      const x = startX + index * (buttonSize + gap) + buttonSize / 2;
      const y = config.y + buttonSize / 2;

      const btn = this.scene.add.image(x, y, tileDef.spriteKey)
        .setDisplaySize(buttonSize, buttonSize)
        .setInteractive({ useHandCursor: true });

      // Label
      this.scene.add.text(x, y + buttonSize / 2 + 4, tileDef.name, {
        fontSize: '9px',
        color: '#aaaacc',
      }).setOrigin(0.5, 0);

      btn.on('pointerdown', () => {
        this.tileManager.selectTile(tileDef.id);
        this.updateHighlight(x, y, buttonSize);
      });

      btn.on('pointerover', () => btn.setAlpha(0.8));
      btn.on('pointerout', () => btn.setAlpha(1));

      this.buttons.set(tileDef.id, btn);
    });
  }

  private updateHighlight(x: number, y: number, size: number): void {
    this.selectedHighlight.clear();
    this.selectedHighlight.lineStyle(3, 0x44aaff, 1);
    this.selectedHighlight.strokeRoundedRect(
      x - size / 2 - 3,
      y - size / 2 - 3,
      size + 6,
      size + 6,
      8
    );
  }
}
