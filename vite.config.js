import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-auto';

export default defineConfig({
  plugins: [
    enhancedImages(),
    sveltekit({
      adapter: adapter()
    })
  ]
});
