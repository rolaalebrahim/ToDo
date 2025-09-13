import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Todo from './Todo.js';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { v4 as uuidv4 } from 'uuid';
import TextField from '@mui/material/TextField';
import { useContext,useState,useEffect} from "react";
import { TodosContext } from '../context/todosContext.js';
import { tabClasses } from '@mui/material/Tab';


export default function TodoList() {
const  {todos,setTodos} =  useContext (TodosContext);
  const [titleInput, setTitleInput] = useState("");
const [displyedTodosType,setDispledTodosType]=useState("all");


const completedTodos= todos.filter((t) => {
  return t.isCompleted
})
const notCompletedTodos= todos.filter((t) => {
  return !t.isCompleted
});

let todosToBeRendered=todos

if (displyedTodosType == "completed")
{
  todosToBeRendered= completedTodos
}else if (displyedTodosType== "non-completed")
  {
    todosToBeRendered= notCompletedTodos
  }
  else{todosToBeRendered=todos}

  const todosJsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
// flteration array





  useEffect(()=>{
    console.log ("calling useEffect");
const storageTodos= JSON.parse(localStorage.getItem("todos")) ?? [];
setTodos(storageTodos);
  },[]);
  
  function changeDisplayedType(e){
    setDispledTodosType(e.target.value)
  }
  
  function handleAddClick() {

    
    //if (!titleInput.trim()) return; // تجاهل إذا كان الحقل فارغ
      //console.log("New todo:", newTodo); // تحقق من البيانات
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false
    };
    const updatedTodos=[...todos, newTodo]; // أضف المهمة
    
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos));
    
    setTitleInput(""); // امسح الحقل بعد الإضافة
  }

  return (
    <Container maxWidth="md">
      <Card sx={{ minWidth: 275 }}
      style =
      {{
        maxHeight: "80vh",
        overflow:"scroll"
      }}> 
        <CardContent>
          <Typography variant="h2">  ToDo مهامي</Typography>
          <Divider />

          <ToggleButtonGroup style={{ direction: 'ltr', marginTop: "30px" }}
          value={displyedTodosType}
          onChange={changeDisplayedType}
          exclusive aria-label="text alignment">
            <ToggleButton value="non-completed" aria-label="left aligned">غير منجز </ToggleButton>
            <ToggleButton value="completed" aria-label="centered">منجز </ToggleButton>
            <ToggleButton value="all" aria-label="right aligned">الكل</ToggleButton>
          </ToggleButtonGroup>

          {/* عرض قائمة المهام */}
          {todosJsx}

          <Grid container spacing={2} style={{ marginTop: "20px", width: "100%" }}>
            {/* TextField - 8 أعمدة */}
            <Grid  item size={8}>
               <TextField
                        fullWidth
                        label="عنوان المهمة"
                        variant="outlined"
                        sx={{
                          "& .MuiOutlinedInput-root": {
               "& fieldset": { borderColor: "#b80c9222" }
                          }
                        }}
                value={titleInput} onChange={(e) => {setTitleInput(e.target.value);}} />
            </Grid>

            {/* Button - 4 أعمدة */}
            <Grid item size={4}>
                    <Button
                      fullWidth
                      variant="contained"
                     sx={{
            height: "56px", // نفس ارتفاع TextField
            backgroundColor: "pink",
            "&:hover": { backgroundColor: "#d48fa6" }
          }}
                onClick=
                { () => {handleAddClick()}}
                disabled={titleInput.length ===0}
              >
                إضافة
              </Button>
            </Grid>

            
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
