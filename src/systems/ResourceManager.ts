import Phaser from 'phaser';
import { RESOURCE_DEFINITIONS } from '../data/resources';
import { GameEvents, type ResourceCost, type ResourceState } from '../types';

export class ResourceManager {
  private scene: Phaser.Scene;
  private resources: Map<string, ResourceState> = new Map();

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.initResources();
  }

  private initResources(): void {
    for (const def of RESOURCE_DEFINITIONS) {
      this.resources.set(def.id, {
        id: def.id,
        amount: def.startingAmount,
      });
    }
  }

  getAmount(resourceId: string): number {
    return this.resources.get(resourceId)?.amount ?? 0;
  }

  getAllResources(): ResourceState[] {
    return Array.from(this.resources.values());
  }

  canAfford(costs: ResourceCost[]): boolean {
    return costs.every((cost) => this.getAmount(cost.resourceId) >= cost.amount);
  }

  spend(costs: ResourceCost[]): boolean {
    if (!this.canAfford(costs)) return false;

    for (const cost of costs) {
      const resource = this.resources.get(cost.resourceId);
      if (resource) {
        resource.amount -= cost.amount;
      }
    }

    this.scene.events.emit(GameEvents.RESOURCE_CHANGED);
    return true;
  }

  add(resourceId: string, amount: number): void {
    const resource = this.resources.get(resourceId);
    if (!resource) return;

    const def = RESOURCE_DEFINITIONS.find((d) => d.id === resourceId);
    const max = def?.maxStorage ?? Infinity;

    resource.amount = Math.min(resource.amount + amount, max);
    this.scene.events.emit(GameEvents.RESOURCE_CHANGED);
  }

  getDefinitions() {
    return RESOURCE_DEFINITIONS;
  }
}
