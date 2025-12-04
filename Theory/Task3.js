// Task 3: Trabajar con Directorios (8 minutos)
// Gestión de directorios y navegación del sistema de archivos.

// Leer Directorios
const fs = require('fs');
const path = require('path');

// Leer contenido de directorio (callback)
fs.readdir('.', (error, archivos) => {
  if (error) {
    console.error('Error al leer directorio:', error.message);
    return;
  }

  console.log('Archivos en el directorio actual:');
  archivos.forEach(archivo => {
    console.log(`- ${archivo}`);
  });
});

// Leer directorio (promises)
async function listarDirectorio(ruta) {
  try {
    const archivos = await fs.promises.readdir(ruta);
    return archivos;
  } catch (error) {
    throw new Error(`Error al leer directorio ${ruta}: ${error.message}`);
  }
}

// Información detallada de archivos
async function listarDirectorioDetallado(ruta) {
  try {
    const archivos = await fs.promises.readdir(ruta);

    const detalles = await Promise.all(
      archivos.map(async (archivo) => {
        const rutaCompleta = path.join(ruta, archivo);
        const stats = await fs.promises.stat(rutaCompleta);

        return {
          nombre: archivo,
          esDirectorio: stats.isDirectory(),
          tamaño: stats.size,
          fechaModificacion: stats.mtime,
          permisos: stats.mode.toString(8)
        };
      })
    );

    return detalles;
  } catch (error) {
    throw new Error(`Error al obtener detalles: ${error.message}`);
  }
}
// Crear y Eliminar Directorios
const fs = require('fs');

// Crear directorio (callback)
fs.mkdir('nuevo-directorio', { recursive: true }, (error) => {
  if (error) {
    console.error('Error al crear directorio:', error.message);
    return;
  }
  console.log('✅ Directorio creado exitosamente');
});

// Crear directorio (promises)
async function crearDirectorio(ruta) {
  try {
    await fs.promises.mkdir(ruta, { recursive: true });
    console.log('✅ Directorio creado exitosamente');
  } catch (error) {
    if (error.code === 'EEXIST') {
      console.log('ℹ️ El directorio ya existe');
    } else {
      console.error('Error al crear directorio:', error.message);
    }
  }
}

// Eliminar directorio vacío
fs.rmdir('directorio-vacio', (error) => {
  if (error) {
    console.error('Error al eliminar directorio:', error.message);
    return;
  }
  console.log('✅ Directorio eliminado');
});

// Eliminar directorio con contenido (Node.js 14+)
fs.rm('directorio-con-archivos', { recursive: true, force: true }, (error) => {
  if (error) {
    console.error('Error al eliminar directorio:', error.message);
    return;
  }
  console.log('✅ Directorio y contenido eliminado');
});
// Información de Archivos y Directorios
const fs = require('fs');

// Obtener información de archivo/directorio
fs.stat('archivo.txt', (error, stats) => {
  if (error) {
    console.error('Error al obtener stats:', error.message);
    return;
  }

  console.log('Es archivo:', stats.isFile());
  console.log('Es directorio:', stats.isDirectory());
  console.log('Tamaño:', stats.size, 'bytes');
  console.log('Fecha creación:', stats.birthtime);
  console.log('Última modificación:', stats.mtime);
  console.log('Permisos:', stats.mode.toString(8));
});

// Verificar existencia
fs.access('archivo.txt', fs.constants.F_OK, (error) => {
  if (error) {
    console.log('❌ El archivo no existe');
  } else {
    console.log('✅ El archivo existe');
  }
});

// Verificar permisos de lectura
fs.access('archivo.txt', fs.constants.R_OK, (error) => {
  if (error) {
    console.log('❌ No hay permisos de lectura');
  } else {
    console.log('✅ Permisos de lectura OK');
  }
});