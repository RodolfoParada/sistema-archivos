// Task 4: Streams para Archivos Grandes (6 minutos)
// Los streams permiten procesar archivos grandes de manera eficiente sin cargar todo en memoria.

// Conceptos Básicos de Streams
const fs = require('fs');

// Crear readable stream
const readableStream = fs.createReadStream('archivo-grande.txt', {
  encoding: 'utf8',
  highWaterMark: 1024 // 1KB por chunk
});

// Eventos del stream
readableStream.on('data', (chunk) => {
  console.log('Chunk recibido:', chunk.length, 'caracteres');
  // Procesar chunk aquí
});

readableStream.on('end', () => {
  console.log('✅ Lectura completada');
});

readableStream.on('error', (error) => {
  console.error('❌ Error en stream:', error.message);
});
// Pipe: Conectar Streams
const fs = require('fs');

// Copiar archivo usando streams (eficiente para archivos grandes)
 readableStream = fs.createReadStream('origen.txt');
const writableStream = fs.createWriteStream('destino.txt');

// Conectar streams con pipe
readableStream.pipe(writableStream);

writableStream.on('finish', () => {
  console.log('✅ Archivo copiado exitosamente con streams');
});

writableStream.on('error', (error) => {
  console.error('❌ Error al copiar:', error.message);
});
Transform Streams
const fs = require('fs');
const { Transform } = require('stream');

// Crear transform stream para convertir a mayúsculas
const transformStream = new Transform({
  transform(chunk, encoding, callback) {
    // Convertir chunk a mayúsculas
    const transformed = chunk.toString().toUpperCase();
    this.push(transformed);
    callback();
  }
});

// Procesar archivo: leer -> transformar -> escribir
const readable = fs.createReadStream('entrada.txt');
const writable = fs.createWriteStream('salida-mayusculas.txt');

readable.pipe(transformStream).pipe(writable);

writable.on('finish', () => {
  console.log('✅ Archivo transformado y guardado');
});
// Streams de Compresión
const fs = require('fs');
const zlib = require('zlib');

// Comprimir archivo
const gzip = zlib.createGzip();
readable = fs.createReadStream('archivo-grande.txt');
writable = fs.createWriteStream('archivo-grande.txt.gz');

readable.pipe(gzip).pipe(writable);

writable.on('finish', () => {
  console.log('✅ Archivo comprimido exitosamente');
});

// Descomprimir archivo
const gunzip = zlib.createGzip();
const compressed = fs.createReadStream('archivo-grande.txt.gz');
const decompressed = fs.createWriteStream('archivo-descomprimido.txt');

compressed.pipe(gunzip).pipe(decompressed);

decompressed.on('finish', () => {
  console.log('✅ Archivo descomprimido exitosamente');
});