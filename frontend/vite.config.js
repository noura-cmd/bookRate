import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react()],
  server: {
    port: 3000,
    proxy: {
      "/books": "http://localhost:5000",
      "/login": "http://localhost:5000",
      "/register": "http://localhost:5000",
       "/home": "http://localhost:5000",
    }
   }  
})
