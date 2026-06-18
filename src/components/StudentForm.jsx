function StudentForm({
  name,
  age,
  major,
  setName,
  setAge,
  setMajor,
  editingId,
  handleSubmit,
  cancelEdit
}) {


return (

<div>

<h3>
{editingId 
? "Update Student" 
: "Add Student"}
</h3>


<form onSubmit={handleSubmit}>


<input
value={name}
placeholder="Name"
onChange={e=>setName(e.target.value)}
/>


<input
value={age}
placeholder="Age"
type="number"
onChange={e=>setAge(e.target.value)}
/>



<select
value={major}
onChange={e=>setMajor(e.target.value)}
>


<option>IT</option>
<option>Business</option>
<option>Design</option>


</select>



<button>

{
editingId
?"Save"
:"Add"
}

</button>


{
editingId &&
<button 
type="button"
onClick={cancelEdit}
>
Cancel
</button>
}


</form>

</div>

)

}


export default StudentForm;