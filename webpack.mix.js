const mix = require('laravel-mix');
const path = require('path');

mix.setPublicPath('dist')
  .js('resources/js/field.js', 'js').vue({version: 3})
  .webpackConfig({
    externals: {
      vue: 'Vue',
    },
    output: {
      uniqueName: 'vendor/package',
    },
    resolve: {
      extensions: ['.*', '.wasm', '.mjs', '.js', '.jsx', '.json', '.vue'],
    }
  })
  .alias({
    'laravel-nova': path.join(__dirname, 'vendor/laravel/nova/resources/js/mixins/packages.js'),
    'axios': path.join(__dirname, 'node_modules/axios'),
    'lodash': path.join(__dirname, 'node_modules/lodash'),
    // Nova UI ships its own copies of these Lodash helpers inside its Icon component.
    '../../node_modules/lodash/camelCase.mjs$': require.resolve('lodash/camelCase'),
    '../../node_modules/lodash/startCase.mjs$': require.resolve('lodash/startCase'),
    '@babel/plugin-transform-runtime': path.join(__dirname, 'node_modules/@babel/plugin-transform-runtime'),
    '@babel/runtime': path.join(__dirname, 'node_modules/@babel/runtime'),
    'vuex': path.join(__dirname, 'node_modules/vuex'),
  })
  .sass('resources/sass/field.scss', 'css')
  .combine([
    'node_modules/axios/LICENSE',
    'node_modules/lodash/LICENSE',
    'node_modules/laravel-vapor/LICENSE.md',
    'node_modules/@babel/runtime/LICENSE',
  ], 'dist/js/dependencies.LICENSE.txt')
