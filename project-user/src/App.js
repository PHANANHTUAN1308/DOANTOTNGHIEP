import "./assets/css/styles.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LayoutUser from "./layouts/user";
import RouterSite from "./router";
import { CartProvider } from "./context/CartContext";
function App() {
  return (
    <div className="App">
      <CartProvider>
      <ToastContainer autoClose={2000}/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LayoutUser />}>
            {RouterSite.RouterPublic.map(function(router,index){
              const Page=router.component;
              return <Route key={index} path={router.path} element ={<Page/>}/>
            })}
          </Route>
        </Routes>
      </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
