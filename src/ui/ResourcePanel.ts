import Phaser from 'phaser';
import type { ResourceManager } from '../systems/ResourceManager';

interface ResourcePanelConfig {
  x: number;
  y: number;
  width: number;
  resourceManager: ResourceManager;
}

export class ResourcePanel {
  private scene: Phaser.Scene;
  private resourceManager: ResourceManager;
  private texts: Map<string, Phaser.GameObjects.Text> = new Map();

  constructor(scene: Phaser.Scene, config: ResourcePanelConfig) {
    this.scene = scene;
    this.resourceManager = config.resourceManager;
    this.create(config);
  }

  private create(config: ResourcePanelConfig): void {
    const definitions = this.resourceManager.getDefinitions();
    const spacing = config.width / definitions.length;

    // Background bar
    const bg = this.scene.add.graphics();
    bg.fillStyle(0x111122, 0.8);
    bg.fillRoundedRect(config.x - 10, config.y, config.width + 20, 36, 8);

    definitions.forEach((def, index) => {
      const x = config.x + index * spacing + spacing / 2;
      const y = config.y + 18;

      // Icon
      this.scene.add.image(x - 35, y, def.icon).setScale(0.7);

      // Name label
      this.scene.add.text(x - 16, y - 8, def.name, {
        fontSize: '10px',
        color: '#888899',
      });

      // Amount text
      const amountText = this.scene.add.text(x - 16, y + 2, '0', {
        fontSize: '14px',
        color: `#${def.color.toString(16).padStart(6, '0')}`,
        fontStyle: 'bold',
      });

      this.texts.set(def.id, amountText);
    });

    this.refresh();
  }

  refresh(): void {
    for (const resource of this.resourceManager.getAllResources()) {
      const text = this.texts.get(resource.id);
      if (text) {
        text.setText(Math.floor(resource.amount).toString());
      }
    }
  }
}
