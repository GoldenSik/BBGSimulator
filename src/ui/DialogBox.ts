import Phaser from 'phaser';
import type { StoryNode } from '../types';

interface DialogBoxConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  onChoice: (nextNodeId: string) => void;
}

export class DialogBox {
  private scene: Phaser.Scene;
  private config: DialogBoxConfig;
  private container!: Phaser.GameObjects.Container;
  private textContent!: Phaser.GameObjects.Text;
  private choiceButtons: Phaser.GameObjects.Container[] = [];

  constructor(scene: Phaser.Scene, config: DialogBoxConfig) {
    this.scene = scene;
    this.config = config;
    this.create();
  }

  private create(): void {
    this.container = this.scene.add.container(this.config.x, this.config.y);

    // Background box
    const bg = this.scene.add.graphics();
    bg.fillStyle(0x0d0d1a, 0.9);
    bg.fillRoundedRect(0, 0, this.config.width, this.config.height, 12);
    bg.lineStyle(2, 0x333366, 0.8);
    bg.strokeRoundedRect(0, 0, this.config.width, this.config.height, 12);
    this.container.add(bg);

    // Story text
    this.textContent = this.scene.add.text(20, 20, '', {
      fontSize: '16px',
      color: '#ccccee',
      wordWrap: { width: this.config.width - 40 },
      lineSpacing: 6,
    });
    this.container.add(this.textContent);
  }

  showNode(node: StoryNode): void {
    // Clear old choices
    for (const btn of this.choiceButtons) {
      btn.destroy();
    }
    this.choiceButtons = [];

    // Set text
    this.textContent.setText(node.text);

    // Create choice buttons
    const textBounds = this.textContent.getBounds();
    let yOffset = Math.min(textBounds.height + 40, this.config.height * 0.55);

    for (const choice of node.choices) {
      const btn = this.createChoiceButton(
        20,
        yOffset,
        choice.text,
        () => this.config.onChoice(choice.nextNodeId)
      );
      this.container.add(btn);
      this.choiceButtons.push(btn);
      yOffset += 40;
    }

    if (node.isEnding) {
      const endText = this.scene.add.text(
        this.config.width / 2 - 20,
        yOffset + 10,
        '~ End of Chapter ~',
        { fontSize: '14px', color: '#ffd700', fontStyle: 'italic' }
      ).setOrigin(0.5, 0);
      const endContainer = this.scene.add.container(0, 0, [endText]);
      this.container.add(endContainer);
      this.choiceButtons.push(endContainer);
    }
  }

  private createChoiceButton(
    x: number,
    y: number,
    text: string,
    callback: () => void
  ): Phaser.GameObjects.Container {
    const btnBg = this.scene.add.graphics();
    btnBg.fillStyle(0x222244, 0.8);
    btnBg.fillRoundedRect(0, 0, this.config.width - 40, 32, 6);

    const btnText = this.scene.add.text(12, 7, `> ${text}`, {
      fontSize: '13px',
      color: '#99aadd',
    });

    const container = this.scene.add.container(x, y, [btnBg, btnText]);

    // Hit area for the whole button
    const zone = this.scene.add.zone(
      (this.config.width - 40) / 2,
      16,
      this.config.width - 40,
      32
    ).setInteractive({ useHandCursor: true });

    zone.on('pointerover', () => {
      btnBg.clear();
      btnBg.fillStyle(0x334466, 1);
      btnBg.fillRoundedRect(0, 0, this.config.width - 40, 32, 6);
      btnText.setColor('#ffffff');
    });

    zone.on('pointerout', () => {
      btnBg.clear();
      btnBg.fillStyle(0x222244, 0.8);
      btnBg.fillRoundedRect(0, 0, this.config.width - 40, 32, 6);
      btnText.setColor('#99aadd');
    });

    zone.on('pointerdown', callback);

    container.add(zone);
    return container;
  }
}
