import { useDispatch, useSelector } from 'react-redux'
import { RxCross2 } from "react-icons/rx";
import './App.css'
import NavBar from './component/NavBar/NavBar'
import Footer from './component/footer/Footer'
import Employes from './component/pages/Employes/Employes'
import { FetchEmployes } from './store/slice/featers/Thunk/FetchEmployes'
import AddEmploye from './component/Forms/NewEmploye/AddEmploye'
import { changeNewEmploye } from './store/slice/featers/other/popup'

function App() {

  const dispatch = useDispatch()
  const NewEmployePop = useSelector(state => state.popupSlice.NewEmploye)
  console.log(NewEmployePop)

  const fetchEmploy = () => {
    dispatch(FetchEmployes({ method: 'get' }))
  }
  const changeEmployeStatus = () => {
    dispatch(changeNewEmploye())
  }

  // const state = useSelector(state=>state)
  // console.log(state)

  return (
    <>
      <div className="flex flex-col min-h-screen relative ">
        <NavBar />
        <div className="flex flex-1 p-7  items-center justify-center">
          <Employes />
        </div>
        <Footer/>

        {
          NewEmployePop &&
          <div className="absolute z-20 flex items-center justify-center h-full w-full bg-[rgba(31, 30, 30, 0.929)]">
            <AddEmploye />
            <button className="btn btn-ghost btn-circle absolute top-10 ">
              <RxCross2 onClick={changeEmployeStatus} className='text-xl font-bold' />
            </button>
          </div>
        }

      </div>
    </>
  )
}

export default App
