import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
//import the tailwindcss plugin 

import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // y-monaco@0.1.6 imports the pre-exports path; monaco-editor@0.58.0 maps ./*.js -> ./esm/vs/*.js
      'monaco-editor/esm/vs/editor/editor.api.js': 'monaco-editor/editor/editor.api.js',
    },
  },
})
