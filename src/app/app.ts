import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { isMutant, validateDna, getHighlightedCells } from './mutant.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  rawInput = signal('ATGCGA\nCAGTGC\nTTATGT\nAGAAGG\nCCCCTA\nTCACTG');
  result = signal<boolean | null>(null);
  error = signal<string | null>(null);
  analyzed = signal(false);
  highlightedCells = signal<Set<string>>(new Set());

  dnaRows = computed(() =>
    this.rawInput()
      .split('\n')
      .map((r) => r.trim().toUpperCase())
      .filter((r) => r.length > 0)
  );

  analyze() {
    const dna = this.dnaRows();
    const err = validateDna(dna);
    if (err) {
      this.error.set(err);
      this.result.set(null);
      this.analyzed.set(false);
      this.highlightedCells.set(new Set());
      return;
    }
    this.error.set(null);
    this.highlightedCells.set(getHighlightedCells(dna));
    this.result.set(isMutant(dna));
    this.analyzed.set(true);
  }

  reset() {
    this.rawInput.set('');
    this.result.set(null);
    this.error.set(null);
    this.analyzed.set(false);
    this.highlightedCells.set(new Set());
  }

  loadExample(mutant: boolean) {
    if (mutant) {
      this.rawInput.set('ATGCGA\nCAGTGC\nTTATGT\nAGAAGG\nCCCCTA\nTCACTG');
    } else {
      this.rawInput.set('ATGCGA\nCAGTGC\nTTATTT\nAGACGG\nGCGTCA\nTCACTG');
    }
    this.result.set(null);
    this.error.set(null);
    this.analyzed.set(false);
    this.highlightedCells.set(new Set());
  }

  isHighlighted(r: number, c: number): boolean {
    return this.highlightedCells().has(`${r},${c}`);
  }

  getBase(r: number, c: number): string {
    return this.dnaRows()[r]?.[c] ?? '';
  }

  trackByIndex(index: number) {
    return index;
  }
}
