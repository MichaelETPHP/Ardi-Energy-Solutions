import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { defaultSite, headFor, jsonLdFor, pages } from './seo.js'

export const render = (path) =>
  renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  )
