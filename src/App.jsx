import {Route,Routes} from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import ProductDetail from './pages/ProductDetail'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
     <Routes>
          <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
              <Route path="/product/:id" element={<ProductDetail />}/>



     </Routes>
        
    </>
  )
}

export default App
