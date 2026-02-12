import { useSelector } from "react-redux"
import EmployesCard from "./EmployesCard"
import Loader from "../../Loader/Loader"
import ErrorCard from "../Error/ErrorCard"

const Employes = () => {
     const Loading = useSelector(state=>state.employesSlice.loading)
     const error = useSelector(state=>state.employesSlice.error)

     if(Loading) return <Loader/>
     if(error) return <ErrorCard/>
     return (
          <div className="">
               <EmployesCard />
          </div>
     )
}



export default Employes
