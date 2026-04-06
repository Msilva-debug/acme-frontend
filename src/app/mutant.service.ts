export function isMutant(dna: string[]): boolean {
  const n = dna.length;
  let sequences = 0;

  const directions = [
    [0, 1],   
    [1, 0],  
    [1, 1],  
    [1, -1], 
  ];

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of directions) {
        const er = r + dr * 3;
        const ec = c + dc * 3;
        if (er < 0 || er >= n || ec < 0 || ec >= n) continue;

       const base = dna[r][c];

       const prevR = r - dr;
       const prevC = c - dc;

       if (
          prevR >= 0 && prevR < n &&
          prevC >= 0 && prevC < n &&
          dna[prevR][prevC] === base
       ) {
        continue;
      }

       if (
          dna[r + dr][c + dc] === base &&
          dna[r + dr * 2][c + dc * 2] === base &&
          dna[r + dr * 3][c + dc * 3] === base
        ) {
        sequences++;
        if (sequences > 1) return true;
      }
            }
    }
  }

  return false;
}

export function validateDna(dna: string[]): string | null {
  if (dna.length === 0) return 'El ADN no puede estar vacío.';
  if (dna.length < 6) return `La secuencia debe tener exactamente 6 filas (tiene ${dna.length}).`;
  if (dna.length > 6) return 'La secuencia no puede tener más de 6 filas.';
  const n = dna.length;
  const valid = /^[ATCG]+$/;
  for (let i = 0; i < n; i++) {
    if (dna[i].length !== n) return `Fila ${i + 1}: debe tener ${n} caracteres (tabla NxN).`;
    if (!valid.test(dna[i])) return `Fila ${i + 1}: solo se permiten letras A, T, C, G.`;
  }
  return null;
}

export function getHighlightedCells(dna: string[]): Set<string> {
  const n = dna.length;
  const highlighted = new Set<string>();

  const directions = [
    [0, 1], [1, 0], [1, 1], [1, -1],
  ];

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of directions) {
        const er = r + dr * 3;
        const ec = c + dc * 3;
        if (er < 0 || er >= n || ec < 0 || ec >= n) continue;

        const base = dna[r][c];
        if (
          dna[r + dr][c + dc] === base &&
          dna[r + dr * 2][c + dc * 2] === base &&
          dna[r + dr * 3][c + dc * 3] === base
        ) {
          for (let k = 0; k < 4; k++) {
            highlighted.add(`${r + dr * k},${c + dc * k}`);
          }
        }
      }
    }
  }

  return highlighted;
}
