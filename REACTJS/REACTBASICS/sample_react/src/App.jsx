import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sample from './component/props&state/Sample1'
import Onchange from './component/events/Onchange'
import Onsubmit from './component/events/Onsubmit'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  // return <Sample text="all good"/>
  // return <Onsubmit/>
  return (
    <div className="App">
      <BrowserRouter>
      <ul>
        <li><Link to='/'>dashboard</Link></li>
        <li><Link to='/Onsubmit'>Onsubmit</Link></li>
        <li>Onchange</li>
      </ul>
        <Routes>
          <Route path='/' element={<Sample/>}></Route>
          <Route path='/Onsubmit'element={<Onsubmit/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
