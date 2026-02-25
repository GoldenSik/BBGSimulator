import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    this.createLoadingBar();
    this.loadAssets();
  }

  create(): void {
    this.scene.start('MainMenuScene');
  }

  private createLoadingBar(): void {
    const { width, height } = this.scale;
    const barWidth = width * 0.6;
    const barHeight = 30;
    const x = (width - barWidth) / 2;
    const y = height / 2;

    const bg = this.add.rectangle(width / 2, y, barWidth, barHeight, 0x333355);
    bg.setStrokeStyle(2, 0x6666aa);

    const fill = this.add.rectangle(x + 2, y, 0, barHeight - 4, 0x4488ff);
    fill.setOrigin(0, 0.5);

    const loadingText = this.add.text(width / 2, y - 40, 'Loading...', {
      fontSize: '20px',
      color: '#aaaacc',
    });
    loadingText.setOrigin(0.5);

    this.load.on('progress', (value: number) => {
      fill.width = (barWidth - 4) * value;
    });
  }

  private loadAssets(): void {
    // Generate placeholder textures for development
    this.createPlaceholderTextures();
  }

  private createPlaceholderTextures(): void {
    // Tile placeholders
    const tileColors: Record<string, number> = {
      'tile-forest': 0x228b22,
      'tile-farm': 0xdaa520,
      'tile-mine': 0x808080,
      'tile-house': 0xcd853f,
      'tile-market': 0x8b4513,
      'tile-empty': 0x2d2d4e,
    };

    for (const [key, color] of Object.entries(tileColors)) {
      const gfx = this.make.graphics({ x: 0, y: 0 });
      gfx.fillStyle(color, 1);
      gfx.fillRoundedRect(0, 0, 64, 64, 6);
      gfx.lineStyle(2, 0xffffff, 0.3);
      gfx.strokeRoundedRect(0, 0, 64, 64, 6);
      gfx.generateTexture(key, 64, 64);
      gfx.destroy();
    }

    // Resource icon placeholders
    const resourceColors: Record<string, number> = {
      'icon-wood': 0x8b5a2b,
      'icon-food': 0xff6347,
      'icon-stone': 0xa9a9a9,
      'icon-gold': 0xffd700,
    };

    for (const [key, color] of Object.entries(resourceColors)) {
      const gfx = this.make.graphics({ x: 0, y: 0 });
      gfx.fillStyle(color, 1);
      gfx.fillCircle(16, 16, 14);
      gfx.lineStyle(2, 0xffffff, 0.5);
      gfx.strokeCircle(16, 16, 14);
      gfx.generateTexture(key, 32, 32);
      gfx.destroy();
    }

    // Story background placeholder
    const storyBg = this.make.graphics({ x: 0, y: 0 });
    storyBg.fillGradientStyle(0x1a1a3e, 0x1a1a3e, 0x2d1a3e, 0x2d1a3e);
    storyBg.fillRect(0, 0, 800, 600);
    storyBg.generateTexture('story-bg', 800, 600);
    storyBg.destroy();

    // Button placeholder
    const btn = this.make.graphics({ x: 0, y: 0 });
    btn.fillStyle(0x4455aa, 1);
    btn.fillRoundedRect(0, 0, 200, 50, 10);
    btn.lineStyle(2, 0x6677cc, 1);
    btn.strokeRoundedRect(0, 0, 200, 50, 10);
    btn.generateTexture('button', 200, 50);
    btn.destroy();
  }
}
