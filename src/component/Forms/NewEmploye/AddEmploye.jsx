import { useSelector, useDispatch } from "react-redux"
import { setName, setBoi, setEmail, setImageUrl } from "../../../store/slice/featers/FormData/FormDataSlice"
import { FetchEmployes } from "../../../store/slice/featers/Thunk/FetchEmployes"
import { changeNewEmploye } from "../../../store/slice/featers/other/popup"


const AddEmploye = () => {

  const dispatch = useDispatch()
  const NewEmploye = useSelector(state => state.popupSlice.NewEmploye)
  const Name = useSelector(state => state.NewEmployeFormSlice.name)
  const Email = useSelector(state => state.NewEmployeFormSlice.email)
  const Boi = useSelector(state => state.NewEmployeFormSlice.Boi)
  const ImageUrl = useSelector(state => state.NewEmployeFormSlice.ImageUrl)


  const data = {
    Name,
    ImageUrl,
    Email,
    Boi,
  }



  const AddEmploye = () => {
    if (!Name || !Email || !ImageUrl || !Boi) { alert('fill All Fiald'); return }
    dispatch(FetchEmployes({ method: 'post', data: data }))
    dispatch(changeNewEmploye())
  }

  const changeName = (e) => {
    dispatch(setName(e.target.value))
  }

  const changeEmail = (e) => {
    dispatch(setEmail(e.target.value));
  }

  const changeBoi = (e) => {
    dispatch(setBoi(e.target.value));
  }

  const changeImageUrl = (e) => {
    dispatch(setImageUrl(e.target.value))
  }
  const handalform = (e) => {
    e.preventDefault();
  }
if(NewEmploye)
  return (
    <>
      <form onSubmit={handalform} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">

        <label className="fieldset">
          <span className="label">Image Url</span>
          <input onChange={changeImageUrl} type="text" className="input validator" placeholder="image url" required />
          <span className="validator-hint hidden">Required</span>
        </label>

        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" onChange={changeName} className="input validator" placeholder="Name" required />
          <p className="validator-hint hidden">Required</p>
        </fieldset>

        <label className="fieldset">
          <span className="label">Email</span>
          <input onChange={changeEmail} type="email" className="input validator" placeholder="Email" required />
          <span className="validator-hint hidden">Required</span>
        </label>

        <label className="fieldset">
          <span className="label">Employe Boi</span>
          <textarea onChange={changeBoi} className="textarea" placeholder="Bio" required></textarea>
          <span className="validator-hint hidden">Required</span>
        </label>

        <button onClick={AddEmploye} className="btn btn-primary mt-4" type="submit">Add Employe</button>

      </form>
    </>
  )
}

export default AddEmploye
