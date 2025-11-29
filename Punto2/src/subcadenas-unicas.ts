function subcadenasUnicas(input: string): string[] {
  const subcadenas: string[] = [];
  
  for (let i = 0; i < input.length; i++) {
    for (let j = i + 1; j <= input.length; j++) {
      const sub = input.slice(i, j);
      if (!subcadenas.includes(sub)) {
        subcadenas.push(sub);
      }
    }
  }
  
  return subcadenas;
}

// INTERACTIVO CON process.stdin
console.log('=== PUNTO 2: SUBCADENAS UNICAS ===');
console.log('Escribe una cadena y presiona ENTER:\n');

process.stdout.write('> ');

process.stdin.once('data', (data) => {
  const input = data.toString().trim();
  process.stdin.end();
  
  console.log(`\nEntrada: "${input}"`);
  const resultado = subcadenasUnicas(input);
  
  console.log(`Subcadenas únicas (${resultado.length}):`);
  resultado.forEach((sub, i) => {
    console.log(`  ${i + 1}. "${sub}"`);
  });
});
