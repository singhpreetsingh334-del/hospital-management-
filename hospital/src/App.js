import logo from './logo.svg';


import Home from './component/Home';
import Service from './component/service';
import { Route,Routes} from 'react-router-dom';
import Layout from './Layout/Layout';
import AboutUs from './component/Aboutus';
import { FaHome } from 'react-icons/fa';


function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}></Route>
      <Route path="service" element={<Service/>}></Route>
      <Route path="Aboutus" element={<AboutUs/>}></Route>
      </Route>
    </Routes>
    </>
  );
}

export default App;
