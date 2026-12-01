import {defineConfig} from 'vite';
import {mapFilePlugin} from './server/map-file.js';

export default defineConfig({
  plugins: [mapFilePlugin()],
});
