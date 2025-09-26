import { useState } from 'react'
import './App.css'
import Banner from './Components/Sections/Banner/Banner'
// import BannerHeader from './Components/Sections/BannerHeader/BannerHeader'
import Players from './Components/Sections/Players/Players'
import Subscribe from './Components/Sections/Subscribe/Subscribe'
import Footer from './Components/Shared/Footer/Footer'
import Navbar from './Components/Shared/Header/Navbar'
import { ToastContainer } from 'react-toastify';


function App() {
  const [addCredit,setAddCredit]=useState(0);

  const handleAddCredit=()=>{
    const newCreditAmount=addCredit+1000000;
    setAddCredit(newCreditAmount)
  }
  

  return (
    <div className='sora-font '>
    <Navbar addCredit={addCredit} />
    <Banner handleAddCredit={handleAddCredit}/>
    {/* <BannerHeader/> */}
    <Players addCredit={addCredit} setAddCredit={setAddCredit}/>
    <Subscribe/>
    <Footer />
    <ToastContainer />
    </div>
  )
}

export default App
