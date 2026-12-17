import './App.scss'
import Clock from '../src/components/Clock/Clock.jsx'
import CategoryContainer from "./containers/CategoryContainer/CategoryContainer.jsx";
import {Bounce, ToastContainer} from 'react-toastify';
function App() {


  return (
    <>
      <Clock title={"Clock"} mode={'digital'} />
        <CategoryContainer/>
        <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
        />
    </>
  )
}

export default App
