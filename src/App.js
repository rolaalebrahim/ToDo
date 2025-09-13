//import { ThemeProvider, createTheme } from '@mui/material/styles';
import TodoList from './components/TodoList';
import { TodosContext } from './context/todosContext.js';
import { useState } from "react";


import { v4 as uuidv4 } from 'uuid';
//const theme = createTheme();
const initialTodos = [
  {
    id: uuidv4(),
    title: "مهمة ١",
    details: "تفاصيل ١",
    isCompleted: true
  },
  {
    id: uuidv4(),
    title: "مهمة ٢",
    details: "تفاصيل ٢",
    isCompleted: false
  }
];

function App() {
    const [todos, setTodos] = useState(initialTodos);
  return (
    //<ThemeProvider theme={theme}>
      <div className="App" style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign:"center",
        background: "pink",
        height: "100vh",
        //
    direction:"rtl"
      }}>
        
        <TodosContext.Provider value={{todos,setTodos}}>    
        <TodoList />



        </TodosContext.Provider>
      </div>
    //</ThemeProvider>
  );
}

export default App;