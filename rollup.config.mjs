import styles from 'rollup-plugin-styles';
import image from '@rollup/plugin-image';
import babel from '@rollup/plugin-babel';
import serve from 'rollup-plugin-serve';
import livereload from 'rollup-plugin-livereload';

export default {
    input: 'index.js',
    output: {
        file: 'dist/bundle.js',
        format: 'iife',
        name: 'bundle',
        sourcemap: true
    },
    plugins: [

        styles({
            mode: 'extract',
            sourceMap: true
        }),


        image(),


        babel({
            babelHelpers: 'bundled',
            presets: ['@babel/preset-env']
        }),


        serve({
            open: true,
            port: 3000,
            contentBase: '.'
        }),


        livereload({
            watch: 'dist',
            delay: 500
        })
    ],
    watch: {
        include: '**'
    }
};