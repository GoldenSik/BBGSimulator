import Phaser from 'phaser';
import { StoryEngine } from '../systems/StoryEngine';
import { DialogBox } from '../ui/DialogBox';
import { chapter1 } from '../data/stories/chapter1';
import type { StoryNode } from '../types';

export class StoryScene extends Phaser.Scene {
  private storyEngine!: StoryEngine;
  private dialogBox!: DialogBox;
  private backgroundImage!: Phaser.GameObjects.Image;
  private titleText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'StoryScene' });
  }

  create(): void {
    const { width, height } = this.scale;

    // Background
    this.backgroundImage = this.add.image(width / 2, height / 2, 'story-bg');
    this.backgroundImage.setDisplaySize(width, height);

    // Chapter title
    this.titleText = this.add.text(width / 2, 30, '', {
      fontSize: '24px',
      color: '#e0e0ff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // Story engine
    this.storyEngine = new StoryEngine();
    this.storyEngine.loadChapter(chapter1);

    // Dialog box
    this.dialogBox = new DialogBox(this, {
      x: width * 0.05,
      y: height * 0.5,
      width: width * 0.9,
      height: height * 0.45,
      onChoice: (nextNodeId: string) => this.advanceStory(nextNodeId),
    });

    // Back button
    this.add.text(20, 20, '< Menu', {
      fontSize: '16px',
      color: '#8888bb',
    })
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.start('MainMenuScene');
      });

    // Start the story
    this.showCurrentNode();
  }

  private showCurrentNode(): void {
    const node = this.storyEngine.getCurrentNode();
    if (!node) return;

    this.titleText.setText(this.storyEngine.getChapterTitle());
    this.dialogBox.showNode(node);

    if (node.image) {
      // Future: load and display story images
    }
  }

  private advanceStory(nextNodeId: string): void {
    const node = this.storyEngine.advanceTo(nextNodeId);
    if (!node) return;

    if (node.isEnding) {
      this.showEnding(node);
    } else {
      this.dialogBox.showNode(node);
    }
  }

  private showEnding(node: StoryNode): void {
    this.dialogBox.showNode(node);

    const { width, height } = this.scale;
    this.time.delayedCall(2000, () => {
      this.add.text(width / 2, height * 0.35, 'Chapter Complete', {
        fontSize: '32px',
        color: '#ffd700',
        fontStyle: 'bold',
      }).setOrigin(0.5);
    });
  }
}
