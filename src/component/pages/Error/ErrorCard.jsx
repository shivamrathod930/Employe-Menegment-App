import { useSelector, useDispatch } from "react-redux"
import { FetchEmployes } from "../../../store/slice/featers/Thunk/FetchEmployes"


const ErrorCard = () => {

     const dispatch = useDispatch()
     const error = useSelector(state => state.employesSlice.error)

     const TryAgain = ()=>{
          dispatch(FetchEmployes({method:'get'}))
     }

     return (
          <>
               <div className="card w-96 bg-base-100 card-xs shadow-sm flex items-center justify-center">
                    <div className="card w-96 bg-base-100 card-xl shadow-sm">
                         <div className="card-body justify-center">
                              <h1 className='text-xl '>{error}</h1>
                              <div className="justify-center card-actions">
                                   <button onClick={TryAgain} className="btn btn-primary">try again</button>
                              </div>
                         </div>
                    </div>
                    </div>
               </>
)}

               export default ErrorCard
