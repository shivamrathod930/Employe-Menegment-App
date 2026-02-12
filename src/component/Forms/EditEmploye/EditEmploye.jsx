

const EditEmploye = () => {
  return (
      <>
      <form className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input validator" placeholder="Name" required />
          <p className="validator-hint hidden">Required</p>
        </fieldset>

        <label className="fieldset">
          <span className="label">Email</span>
          <input type="email" className="input validator" placeholder="Email" required />
          <span className="validator-hint hidden">Required</span>
        </label>

        <label className="fieldset">
          <span className="label">Employe Boi</span>
         <textarea className="textarea" placeholder="Bio" required></textarea>
          <span className="validator-hint hidden">Required</span>
        </label>
        
        <button className="btn btn-primary mt-4" type="submit">Edit Employe data</button>
       
      </form>
    </>
  )
}

export default EditEmploye
