import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { headFor } from './seo.js'
import './index.css'

const root = document.getElementById('root')
const path = window.location.pathname
const app = (
  <React.StrictMode>
    <App path={path} />
  </React.StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs); dev pages are not.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  document.title = headFor(path).title
  createRoot(root).render(app)
}
