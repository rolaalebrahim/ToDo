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
import {v4 as uuidv4} from 'uuid';
import TextField from '@mui/material/TextField';
import {useState} from "react";

const initialTodos= [

  {
id:uuidv4(),
title:"gg",
details:"hh",
isComplite:true

  },
{
id:uuidv4(),
title:"gg",
details:"hh",
isComplite:true

  },

  {
id:uuidv4(),
title:"gg",
details:"hh",
isComplite:true

  },

  {
id:uuidv4(),
title:"ggv nvnb",
details:"hh",
isComplite:true

  }



]


export default function TodoList() {
const [todos,setTodos]= useState(initialTodos)

const  [titleInput,setTitelInput]=useState("");

const todosJsx=todos.map((t)=>{
return <Todo  key ={t.id} title={t.title} details={t.details}/>
});
function handleAddClick(){
const newTodo={
id:uuidv4(),
title:titleInput,
details:"",
isComplited:false

};
//setTodos{[...todos,newTodo]}
  //alert("hello");
}
  return (
    <Container maxWidth="md" >
      <Card sx={{ minWidth: 275,  }}
      // style={{ display: 'flex', gap: '1px' ,
       
        //justifyContent: "center",
        //alignItems: "center", }}
        >
        <CardContent  >
          <Typography variant="h2"> مهامي</Typography>
          <Divider />
           <ToggleButtonGroup 
              style ={{direction:'ltr',marginTop:"30px"}}>
               exclusive 
            aria-label ="text alignment "
      
            <ToggleButton value="left" aria-label="left aligned">
            غير منجز 
            </ToggleButton>
            <ToggleButton value="center" aria-label="centered">
              منجز
            </ToggleButton>
            <ToggleButton value="right" aria-label="right aligned">
              الكل
            </ToggleButton>
           
      
      </ToggleButtonGroup>  
      <todosJsx/>


       <Grid container spacing={2} style={{ marginTop: "20px", width: "100%" }}>
      {/* TextField - 8 أعمدة */}
      <Grid item size={8}>
        <TextField
          fullWidth
          label="عنوان المهمة"
          variant="outlined"
          sx={{
            "& .MuiOutlinedInput-root": {
 "& fieldset": { borderColor: "#b80c9222" }
            }
          }}
          value={titleInput}
          onChange={(e)=>{
            setTitelInput(e.target.value);
          }}
        />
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
          onClick={() => {
            handleAddClick();
          }}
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