// Task 1: Operaciones Síncronas vs Asíncronas (8 minutos)
// Node.js proporciona dos formas de trabajar con el sistema de archivos: síncrona y asíncrona.

// Operaciones Síncronas (Bloqueantes)
const fs = require('fs');
const path = require('path');

console.log('🚀 Iniciando operaciones síncronas...\n');

// Leer archivo de forma síncrona
try {
  const contenido = fs.readFileSync('archivo.txt', 'utf8');
  console.log('✅ Archivo leído:', contenido.substring(0, 50) + '...');
} catch (error) {
  console.log('❌ Error al leer archivo:', error.message);
}

// Escribir archivo de forma síncrona
try {
  fs.writeFileSync('salida.txt', 'Contenido escrito de forma síncrona');
  console.log('✅ Archivo escrito exitosamente');
} catch (error) {
  console.log('❌ Error al escribir archivo:', error.message);
}

console.log('🏁 Operaciones síncronas completadas\n');
// Problemas de las operaciones síncronas:

// Bloquean el event loop
// Una operación lenta detiene toda la aplicación
// No escalan bien con múltiples usuarios
// Mala experiencia de usuario
// Operaciones Asíncronas (No Bloqueantes)
console.log('🚀 Iniciando operaciones asíncronas...\n');

// Leer archivo de forma asíncrona
fs.readFile('archivo.txt', 'utf8', (error, contenido) => {
  if (error) {
    console.log('❌ Error al leer archivo:', error.message);
    return;
  }
  console.log('✅ Archivo leído:', contenido.substring(0, 50) + '...');
});

// Escribir archivo de forma asíncrona
fs.writeFile('salida-async.txt', 'Contenido escrito de forma asíncrona', (error) => {
  if (error) {
    console.log('❌ Error al escribir archivo:', error.message);
    return;
  }
  console.log('✅ Archivo escrito exitosamente');
});

console.log('⚡ Operaciones asíncronas iniciadas (no bloqueantes)\n');
// Ventajas de las operaciones asíncronas:

// No bloquean el event loop
// Permiten múltiples operaciones concurrentes
// Mejor rendimiento y escalabilidad
// Mejor experiencia de usuario
// Promises con fs (Node.js 10+)
const fs = require('fs').promises; // Versión con promises

async function operacionesConPromises() {
  try {
    console.log('🚀 Iniciando operaciones con promises...\n');

    // Leer archivo
    const contenido = await fs.readFile('archivo.txt', 'utf8');
    console.log('✅ Archivo leído con promises:', contenido.substring(0, 50) + '...');

    // Escribir archivo
    await fs.writeFile('salida-promises.txt', 'Contenido escrito con promises');
    console.log('✅ Archivo escrito con promises exitosamente');

  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

operacionesConPromises();
