import {
useState,
useEffect,
useReducer,
useMemo,
useCallback,
useContext
}
from "react";


import {ThemeContext} from "../context/ThemeContext";

import studentReducer from "../reducer/studentReducer";

import {INITIAL_STUDENTS}
from "../data/students";


import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";
import SearchFilter from "./SearchFilter";



function StudentManager(){


const {dark,setDark}=useContext(ThemeContext);



const [students,dispatch]=useReducer(
studentReducer,
INITIAL_STUDENTS
);



const [name,setName]=useState("");
const [age,setAge]=useState("");
const [major,setMajor]=useState("IT");


const [editingId,setEditingId]=useState(null);



const [searchKeyword,setSearchKeyword]=useState("");

const [filterMajor,setFilterMajor]=useState("All");





useEffect(()=>{

let data=localStorage.getItem("students_data");

if(data){

dispatch({
type:"SET_STUDENTS",
payload:JSON.parse(data)
})

}

},[]);




useEffect(()=>{

localStorage.setItem(
"students_data",
JSON.stringify(students)
)

},[students]);






const filteredStudents=useMemo(()=>{


return students.filter(student=>{


let nameMatch=
student.name
.toLowerCase()
.includes(
searchKeyword.toLowerCase()
);


let majorMatch=
filterMajor==="All"
||
student.major===filterMajor;



return nameMatch && majorMatch;


})


},[students,searchKeyword,filterMajor]);







const handleSubmit=useCallback((e)=>{


e.preventDefault();



let student={

id: editingId 
? editingId
:
Date.now(),

name,

age:Number(age),

major

};




dispatch({

type:
editingId
?
"EDIT_STUDENT"
:
"ADD_STUDENT",

payload:student

});



setName("");
setAge("");
setMajor("IT");
setEditingId(null);



},[name,age,major,editingId]);







return (

<div
style={{
background:dark?"#222":"white",
color:dark?"white":"black",
minHeight:"100vh",
padding:20
}}
>


<h1>
Student Manager
</h1>



<button
onClick={()=>setDark(!dark)}
>

Change Theme

</button>



<StudentForm

name={name}
age={age}
major={major}

setName={setName}
setAge={setAge}
setMajor={setMajor}

editingId={editingId}

handleSubmit={handleSubmit}

cancelEdit={()=>setEditingId(null)}

/>



<SearchFilter

searchKeyword={searchKeyword}
setSearchKeyword={setSearchKeyword}

filterMajor={filterMajor}
setFilterMajor={setFilterMajor}

/>



<StudentTable

students={filteredStudents}

editStudent={(s)=>{

setEditingId(s.id);
setName(s.name);
setAge(s.age);
setMajor(s.major);

}}


deleteStudent={(id)=>

dispatch({

type:"DELETE_STUDENT",
payload:id

})

}


/>



</div>


)


}


export default StudentManager;