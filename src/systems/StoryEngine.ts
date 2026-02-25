import type { StoryChapter, StoryNode } from '../types';

export class StoryEngine {
  private chapter: StoryChapter | null = null;
  private currentNodeId: string | null = null;
  private visitedNodes: Set<string> = new Set();

  loadChapter(chapter: StoryChapter): void {
    this.chapter = chapter;
    this.currentNodeId = chapter.startNodeId;
    this.visitedNodes.clear();
    this.visitedNodes.add(chapter.startNodeId);
  }

  getCurrentNode(): StoryNode | null {
    if (!this.chapter || !this.currentNodeId) return null;
    return this.chapter.nodes.find((n) => n.id === this.currentNodeId) ?? null;
  }

  getChapterTitle(): string {
    return this.chapter?.title ?? '';
  }

  advanceTo(nodeId: string): StoryNode | null {
    if (!this.chapter) return null;

    const node = this.chapter.nodes.find((n) => n.id === nodeId);
    if (!node) return null;

    this.currentNodeId = nodeId;
    this.visitedNodes.add(nodeId);
    return node;
  }

  hasVisited(nodeId: string): boolean {
    return this.visitedNodes.has(nodeId);
  }

  isComplete(): boolean {
    const current = this.getCurrentNode();
    return current?.isEnding === true;
  }

  reset(): void {
    if (this.chapter) {
      this.currentNodeId = this.chapter.startNodeId;
      this.visitedNodes.clear();
      this.visitedNodes.add(this.chapter.startNodeId);
    }
  }
}
