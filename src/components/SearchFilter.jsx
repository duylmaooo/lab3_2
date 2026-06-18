function SearchFilter({
searchKeyword,
setSearchKeyword,
filterMajor,
setFilterMajor
}){


return (

<div>


<input
placeholder="Search..."
value={searchKeyword}
onChange={
e=>setSearchKeyword(e.target.value)
}
/>



<select
value={filterMajor}
onChange={
e=>setFilterMajor(e.target.value)
}
>

<option>All</option>
<option>IT</option>
<option>Business</option>
<option>Design</option>


</select>



</div>

)


}


export default SearchFilter;