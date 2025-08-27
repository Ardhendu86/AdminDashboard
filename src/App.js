import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Home';
import Header from './component/Header';
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from './component/Sidebar';
import { createContext, useEffect, useState } from 'react';

const MyContext = createContext();

function App() {

  const [isTogglesidebar, setisTogglesidebar] = useState(false);

  const values = {
    isTogglesidebar,
    setisTogglesidebar
  }


  return (

    <BrowserRouter>
      <MyContext.Provider value={values}>
        <Header />
        <div className='main d-flex'>
          <div className={`sidebarWrapper ${isTogglesidebar===true ? 'toggle' : ''}`}>
            <Sidebar />
          </div>

          <div className={`content ${isTogglesidebar===true ? 'toggle' : ''}`}>
            <Routes>
              <Route exact path='/' element={<Dashboard />} />
              <Route exact path='/dashboard' element={<Dashboard />} />
            </Routes>
          </div>

        </div>
      </MyContext.Provider>
    </BrowserRouter>

  );
}

export default App;

export { MyContext }
