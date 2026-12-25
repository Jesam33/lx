import { createRoot } from 'react-dom/client'
import '@fontsource/bodoni-moda/latin-400.css'
import '@fontsource/bodoni-moda/latin-400-italic.css'
import '@fontsource/eb-garamond/latin-400.css'
import '@fontsource/pinyon-script/latin-400.css'
import './styles.css'
import App from './App.jsx'

// Hold the first frame until the lettering is ready, so her name never flashes in a fallback font.
const lettering = ['1em "Pinyon Script"', '1em "Bodoni Moda"', 'italic 1em "Bodoni Moda"', '1em "EB Garamond"']
const ready = Promise.all(lettering.map(f => document.fonts.load(f))).catch(() => {})
const patience = new Promise(done => setTimeout(done, 4000))

Promise.race([ready, patience]).then(() => createRoot(document.getElementById('root')).render(<App />))
