import { createPortal } from 'react-dom'
import React, { useSyncExternalStore } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App.jsx'
import Contents from './Contents.jsx'
import PageHead from './PageHead.jsx'
import './styles.css'

function subscribe(update) {
  window.addEventListener('popstate', update)
  return () => window.removeEventListener('popstate', update)
}

function Site() {
  const path = useSyncExternalStore(subscribe, current, current)
  return <>{path === '/poems/' ? <Contents /> : <App path={path} />}</>
}

const current = () => location.pathname.replace(/\/?$/, '/')
function Head() {
  const path = useSyncExternalStore(subscribe, current, current)
  return createPortal(<PageHead path={path} />, document.head)
}
document.head.querySelectorAll('[data-publication]').forEach((tag) => tag.remove())
createRoot(document.createElement('div')).render(<Head />)
const root = document.getElementById('root')
if (root.hasChildNodes()) hydrateRoot(root, <Site />)
else createRoot(root).render(<Site />)
