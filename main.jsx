import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
const marker = "PR215 MCP REACT STANDALONE"
function Site() {
  const [count, setCount] = useState(0)
  return <main><h1>{marker}</h1><p>{location.pathname === '/details/qa' ? 'Deep link rendered' : 'Home rendered'}</p><a href="/details/qa">Deep link</a><button onClick={() => setCount(count + 1)}>JavaScript count: {count}</button></main>
}
createRoot(document.querySelector('#app')).render(<Site />)
