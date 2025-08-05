import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home1 from './components/Home1';
import About from './components/About';
import User from './components/User';

function App() {
  return (
    <>
    
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home1/>}/>
        <Route path='about' element={<About/>}/>
        <Route path='user' element={<User/>}/>
      </Routes>
    
    </BrowserRouter>
    </>
  );
}

export default App;
