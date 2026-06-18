function StudentTable({
students,
editStudent,
deleteStudent
}){


return (

<table border="1">


<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Age</th>
<th>Major</th>
<th>Action</th>
</tr>

</thead>


<tbody>


{
students.map(student=>(


<tr key={student.id}>


<td>{student.id}</td>

<td>{student.name}</td>

<td>{student.age}</td>

<td>{student.major}</td>


<td>


<button
onClick={()=>editStudent(student)}
>
Edit
</button>


<button
onClick={()=>deleteStudent(student.id)}
>
Delete
</button>


</td>


</tr>


))
}


</tbody>


</table>


)


}


export default StudentTable;