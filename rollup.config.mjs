export default {
    input: 'index.js',          // Входной файл
    output: {
        file: 'dist/bundle.js',   // Выходной файл (будет создан в папке dist)
        format: 'iife',           // Формат (iife подходит для браузеров)
        name: 'bundle'            // Имя глобальной переменной (если нужно)
    }
};