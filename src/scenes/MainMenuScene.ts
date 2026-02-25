import Phaser from 'phaser';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainMenuScene' });
  }

  create(): void {
    const { width, height } = this.scale;

    // Title
    this.add.text(width / 2, height * 0.2, 'BBG Simulator', {
      fontSize: '48px',
      color: '#e0e0ff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.3, 'Build. Manage. Explore.', {
      fontSize: '18px',
      color: '#8888bb',
    }).setOrigin(0.5);

    // Menu buttons
    const buttons = [
      { text: 'Build Mode', scene: 'GameScene', y: 0.45 },
      { text: 'Story Mode', scene: 'StoryScene', y: 0.57 },
    ];

    for (const btn of buttons) {
      this.createMenuButton(width / 2, height * btn.y, btn.text, () => {
        this.scene.start(btn.scene);
      });
    }

    // Version text
    this.add.text(width / 2, height * 0.92, 'v0.1.0 — Early Development', {
      fontSize: '12px',
      color: '#555577',
    }).setOrigin(0.5);
  }

  private createMenuButton(x: number, y: number, label: string, callback: () => void): void {
    const bg = this.add.image(x, y, 'button').setInteractive({ useHandCursor: true });
    const text = this.add.text(x, y, label, {
      fontSize: '20px',
      color: '#ffffff',
    }).setOrigin(0.5);

    bg.on('pointerover', () => {
      bg.setTint(0xaabbff);
      text.setColor('#ffffff');
    });

    bg.on('pointerout', () => {
      bg.clearTint();
      text.setColor('#ffffff');
    });

    bg.on('pointerdown', callback);
  }
}
