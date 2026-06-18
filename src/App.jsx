import {ThemeProvider}
from "./context/ThemeContext";

import StudentManager
from "./components/StudentManager";


function App(){


return (

<ThemeProvider>

<StudentManager/>

</ThemeProvider>

)


}


export default App;