import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
plugins: [react()],
build: {
rolldownOptions: {
output: {
codeSplitting: {
groups: [
{
name: 'three',
test: /[\/]node_modules[\/]three[\/]/,
},
{
name: 'gsap',
test: /[\/]node_modules[\/]gsap[\/]/,
},
],
},
},
},
},
})