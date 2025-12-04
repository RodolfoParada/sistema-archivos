// Task 2: Leer y Escribir Archivos (8 minutos)
// Operaciones básicas de lectura y escritura de archivos.

// Leer Archivos
const fs = require('fs');

// Leer archivo completo (callback)
fs.readFile('archivo.txt', 'utf8', (error, data) => {
  if (error) {
    console.error('Error al leer:', error.message);
    return;
  }
  console.log('Contenido:', data);
});

// Leer archivo completo (promises)
async function leerArchivoCompleto(ruta) {
  try {
    const contenido = await fs.promises.readFile(ruta, 'utf8');
    return contenido;
  } catch (error) {
    throw new Error(`Error al leer archivo ${ruta}: ${error.message}`);
  }
}

// Leer partes de un archivo
fs.open('archivo-grande.txt', 'r', (error, fd) => {
  if (error) {
    console.error('Error al abrir:', error.message);
    return;
  }

  const buffer = Buffer.alloc(1024); // Leer 1KB a la vez

  fs.read(fd, buffer, 0, buffer.length, 0, (error, bytesRead) => {
    if (error) {
      console.error('Error al leer:', error.message);
      return;
    }

    console.log('Bytes leídos:', bytesRead);
    console.log('Contenido:', buffer.slice(0, bytesRead).toString());

    fs.close(fd, () => console.log('Archivo cerrado'));
  });
});
// Escribir Archivos
const fs = require('fs');

// Escribir archivo completo (callback)
fs.writeFile('nuevo-archivo.txt', 'Contenido del archivo', 'utf8', (error) => {
  if (error) {
    console.error('Error al escribir:', error.message);
    return;
  }
  console.log('✅ Archivo escrito exitosamente');
});

// Escribir archivo completo (promises)
async function escribirArchivo(ruta, contenido) {
  try {
    await fs.promises.writeFile(ruta, contenido, 'utf8');
    console.log('✅ Archivo escrito exitosamente');
  } catch (error) {
    console.error('Error al escribir:', error.message);
  }
}

// Agregar contenido a archivo existente
fs.appendFile('log.txt', '\nNueva entrada de log', 'utf8', (error) => {
  if (error) {
    console.error('Error al agregar:', error.message);
    return;
  }
  console.log('✅ Contenido agregado al archivo');
});

// Escribir múltiples archivos en secuencia
async function escribirMultiplesArchivos() {
  const archivos = [
    { nombre: 'archivo1.txt', contenido: 'Contenido 1' },
    { nombre: 'archivo2.txt', contenido: 'Contenido 2' },
    { nombre: 'archivo3.txt', contenido: 'Contenido 3' }
  ];

  for (const archivo of archivos) {
    try {
      await fs.promises.writeFile(archivo.nombre, archivo.contenido);
      console.log(`✅ ${archivo.nombre} creado`);
    } catch (error) {
      console.error(`❌ Error creando ${archivo.nombre}:`, error.message);
    }
  }
}

escribirMultiplesArchivos();
// Copiar y Mover Archivos
const fs = require('fs');

// Copiar archivo (callback)
fs.copyFile('origen.txt', 'destino.txt', (error) => {
  if (error) {
    console.error('Error al copiar:', error.message);
    return;
  }
  console.log('✅ Archivo copiado exitosamente');
});

// Copiar archivo (promises)
async function copiarArchivo(origen, destino) {
  try {
    await fs.promises.copyFile(origen, destino);
    console.log('✅ Archivo copiado exitosamente');
  } catch (error) {
    console.error('Error al copiar:', error.message);
  }
}

// Mover/renombrar archivo
fs.rename('viejo-nombre.txt', 'nuevo-nombre.txt', (error) => {
  if (error) {
    console.error('Error al renombrar:', error.message);
    return;
  }
  console.log('✅ Archivo renombrado exitosamente');
});