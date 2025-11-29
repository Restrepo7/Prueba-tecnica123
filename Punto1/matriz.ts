export enum Operacion {
  ROTAR_DERECHA = 'ROTAR_DERECHA',
  ROTAR_IZQUIERDA = 'ROTAR_IZQUIERDA',
  ESPEJO_HORIZONTAL = 'ESPEJO_HORIZONTAL',
  ESPEJO_VERTICAL = 'ESPEJO_VERTICAL',
  TRANSPONER = 'TRANSPONER',
}

export type Matriz = string[][];

/**
 * Aplica una secuencia de operaciones sobre una matriz de strings.
 */
export function transformarTablero(
  matriz: Matriz,
  operaciones: Operacion[],
): Matriz {
  // Copia superficial de la matriz (para no mutar el argumento original)
  let resultado: Matriz = matriz.map(fila => [...fila]);

  for (const op of operaciones) {
    switch (op) {
      case Operacion.ROTAR_DERECHA:
        resultado = rotarDerecha(resultado);
        break;
      case Operacion.ROTAR_IZQUIERDA:
        resultado = rotarIzquierda(resultado);
        break;
      case Operacion.ESPEJO_HORIZONTAL:
        resultado = espejoHorizontal(resultado);
        break;
      case Operacion.ESPEJO_VERTICAL:
        resultado = espejoVertical(resultado);
        break;
      case Operacion.TRANSPONER:
        resultado = transponer(resultado);
        break;
      default:
        // Si llega una operación desconocida, simplemente la ignora
        break;
    }
  }

  return resultado;
}

/**
 * Intercambia filas por columnas.
 */
export function transponer(m: Matriz): Matriz {
  const filas = m.length;
  const columnas = m[0]?.length ?? 0;
  const res: Matriz = Array.from(
    { length: columnas },
    () => Array<string>(filas),
  );

  for (let i = 0; i < filas; i++) {
    for (let j = 0; j < columnas; j++) {
      res[j][i] = m[i][j];
    }
  }
  return res;
}

/**
 * Invierte el orden de las filas (efecto espejo horizontal).
 */
export function espejoHorizontal(m: Matriz): Matriz {
  return [...m].reverse();
}

/**
 * Invierte el orden de las columnas (efecto espejo vertical).
 */
export function espejoVertical(m: Matriz): Matriz {
  return m.map(fila => [...fila].reverse());
}

/**
 * Rotar 90° a la derecha: transponer + espejo vertical.
 */
export function rotarDerecha(m: Matriz): Matriz {
  return espejoVertical(transponer(m));
}

/**
 * Rotar 90° a la izquierda: transponer + espejo horizontal.
 */
export function rotarIzquierda(m: Matriz): Matriz {
  return espejoHorizontal(transponer(m));
}

// ----------------------
// Tests rápidos en consola
// ----------------------
  const matrizBase: Matriz = [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['G', 'H', 'I'],
  ];

  console.log('Matriz base:');
  console.table(matrizBase);

  console.log('\nROTAR_DERECHA:');
  console.table(transformarTablero(matrizBase, [Operacion.ROTAR_DERECHA]));

  console.log('\nROTAR_IZQUIERDA:');
  console.table(transformarTablero(matrizBase, [Operacion.ROTAR_IZQUIERDA]));

  console.log('\nESPEJO_HORIZONTAL:');
  console.table(transformarTablero(matrizBase, [Operacion.ESPEJO_HORIZONTAL]));

  console.log('\nESPEJO_VERTICAL:');
  console.table(transformarTablero(matrizBase, [Operacion.ESPEJO_VERTICAL]));

  console.log('\nTRANSPONER:');
  console.table(transformarTablero(matrizBase, [Operacion.TRANSPONER]));

  console.log('\nCombinado [ROTAR_DERECHA, ESPEJO_VERTICAL]:');
  console.table(
    transformarTablero(matrizBase, [
      Operacion.ROTAR_DERECHA,
      Operacion.ESPEJO_VERTICAL,
    ]),
  );

