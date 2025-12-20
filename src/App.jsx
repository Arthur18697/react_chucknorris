import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BrowserInfo from './pages/BrowserInfo'
import ChuckNorris from './pages/ChuckNorris'
import About from './pages/About'


function App() {
return (
<BrowserRouter>
<Navbar />
<div className="container">
<Routes>
<Route path="/" element={<BrowserInfo />} />
<Route path="/chuck" element={<ChuckNorris />} />
<Route path="/sobre" element={<About />} />
</Routes>
</div>
</BrowserRouter>
)
}


export default App