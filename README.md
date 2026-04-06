# Mutant Detector

Aplicación Angular que analiza una secuencia de ADN y determina si pertenece a un mutante o a un humano.

## Cómo correr el proyecto

```bash
npm install
npm start
```

Abre `http://localhost:4200` en el navegador.

## Cómo funciona

Se recibe un array de strings que representa una tabla NxN de ADN. Cada string es una fila y solo puede contener los caracteres `A`, `T`, `C`, `G`.

Un individuo es **mutante** si se encuentran **2 o más secuencias independientes** de 4 bases nitrogenadas iguales, ya sea en dirección horizontal, vertical o diagonal.

La función principal vive en `src/app/mutant.service.ts`:

```ts
isMutant(dna: string[]): boolean
```

## Lógica de detección

El algoritmo recorre la matriz en las 4 direcciones posibles tratando cada una como una línea continua. Cuando detecta 4 caracteres iguales consecutivos, cuenta esa secuencia y **avanza el cursor 4 posiciones** antes de continuar, evitando contar el mismo bloque más de una vez.

### Reglas de conteo

| Caso | Resultado |
|---|---|
| `GGGG` en una dirección | 1 secuencia |
| `GGGGGG` en una dirección | 1 secuencia (no se solapan) |
| `GGGG` horizontal + `CCCC` vertical | 2 secuencias → **mutante** |

### Ejemplo mutante

```
ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA   ← 4 C horizontales
TCACTG
```

La diagonal `A→A→A→A` y la horizontal `CCCC` forman 2 secuencias independientes → `isMutant` retorna `true`.

## Estructura del proyecto

```
src/
  app/
    mutant.service.ts   # Algoritmo isMutant + validación + highlight
    app.ts              # Componente principal
    app.html            # Template
    app.css             # Estilos
```
