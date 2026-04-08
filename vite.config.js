import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // Para que funcione al abrir el index.html en cualquier lugar o host
  server: {
    host: true // Expone el servidor en la red local para ver en el celular
  }
})
