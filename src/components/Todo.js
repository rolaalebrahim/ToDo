import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useContext,useState,useEffect } from 'react';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import {TodosContext} from '../context/todosContext.js'
 
export default function Todo ({todo,handleCheck}){
function handleCheckClick(todoId){
  const updatedTodos=todos.map((t) =>{
  if (t.id == todo.id)

    {

    t.isCompleted =! t.isCompleted 
  }
    return t
  });
setTodos(updatedTodos);
   localStorage.setItem("todos",JSON.stringify(updatedTodos));
}
  

const [updateTodo,setUpdateTodo]=useState({title:"",details:""})
const [showUpdateDialog,setShowUpdateDialog]=useState(false)
const [showDeleteDialog,setShowDeleteDialog]= useState(false)
const {todos,setTodos}=useContext(TodosContext);

function handleUpdateClose(){
     setShowUpdateDialog(false)
}
function handleUpdateClick(){
    setShowUpdateDialog(true)}
//function  handleCheckClick(){
   // handleCheck(todo.id);

//}
//{*/..للاغلاق اذا ضغطنا ب مكان فاضي...*/}
function handleDeleteConfirm(){
     setShowDeleteDialog(false)
}

function handleDeleteClick(){
    setShowDeleteDialog(true)
}

function handleUpdateConfirm(){
const updatedTodos= todos.map((t) => {
    if (t.id==todo.id)
        {
        return {...t,title:updateTodo.title,details:updateTodo.details};
          }  else{
            return t ;
        }
    
}); 
    
 setTodos(updatedTodos);
 localStorage.setItem("todos",JSON.stringify(updatedTodos)); 
 setShowUpdateDialog (false);
}



function handleDeleteConfirm(){
    const updatedTodos= todos.filter((t)=> {
        
            if (t.id === todo.id)
            {
                return false;
             } else
                {
                    return true;
            }
        })
        
        setTodos(updatedTodos);
       localStorage.setItem("todos",JSON.stringify(updatedTodos));
}
return(
        <>
         <Dialog
         style={{direction:"rtl"}}
         onClose={handleDeleteConfirm}
        open={showDeleteDialog}
        
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
         هل أنت متأكد من حذف المهمة
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
          . لا يمكنك التراجع عن الحذف عند الاغلاق</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleDeleteConfirm} >نعم قم بالحذف</Button>
          <Button onClick={handleDeleteConfirm}>  اغلاق</Button>
        </DialogActions>
      </Dialog>


      {/*edit dialog*/}



      <Dialog
         style={{direction:"rtl"}}
         onClose={handleUpdateClose}
        open={showUpdateDialog}
        
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
         تعديل مهمة
        </DialogTitle>
        <DialogContent>
             <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="عنوان المهمة"
              fullWidth
              variant="standard"
              value={updateTodo.title}
              onChange={(e) => {
                setUpdateTodo({...updateTodo, title:e.target.value});
              }}
            />
             <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="التفاصيل"
              fullWidth
              variant="standard"
              value={updateTodo.details}
              onChange={(e) => {
                setUpdateTodo({...updateTodo, details:e.target.value});
              }}
            />
          <DialogContentText id="alert-dialog-description">
      ?  هل انت متأكد من تعديل المهمة</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleUpdateConfirm} >تأكيد
            </Button>
          <Button onClick={handleUpdateClose}>  اغلاق</Button>
        </DialogActions>
      </Dialog>
        <Card
        className="todoCard"
        sx={{ minWidth: 275, background :"#420227ff", color:"white", marginTop:5}}
              
                >
                <CardContent  >
                    <Grid container spacing={2}>
                        <Grid size={8}>
                     <Typography variant="h5" sx={{textAlign:"right"}}
                    style={{textDecoration:todo.isCompleted ? "line-through":"none"}}>
                         {todo.title}
                         </Typography>
                     <Typography variant="h6" sx={{textAlign:"right"}}>
                         {todo.details}
                         </Typography>
           </Grid>
                    <Grid size={4}  display="flex" justifyContent="space-around" alignItems="center"  >
                      <IconButton 
                      className="iconButton"
                      aria-label="EditIco"
                         style={{color:"#640645ff",
                         background:"#f5ecf2ff",
                         border:"solid",
                         borderColor:"#640645ff 3px"}}
                         onClick={() => 
                         {
                           handleUpdateClick(); 
                         }
                         }
                         >
                        <EditOutlinedIcon />
                      </IconButton>
                     <IconButton 
                     onClick={() =>
                     { handleCheckClick();

                     }
                     }
                     className="iconButton"
                     aria-label="CheckIcon"
                         style={{color:todo.isCompleted ?"#f5ecf2ff":"#75f10eff",
                         background:todo.isCompleted ? "#75f10eff" :"#f5ecf2ff",
                         border:"solid",
                         borderColor:"#640645ff 3px"}}>
                        <CheckOutlinedIcon />
                    </IconButton>
                    



                    <IconButton 
                    className="iconButton"
                    aria-label="delete"
                          style={{color:"#640645ff",
                          background:"#f5ecf2ff",
                          border:"solid",
                          borderColor:"#640645ff 3px"}}
                          onClick={ handleDeleteClick}
                          
                          >
                        <DeleteOutlineOutlinedIcon />

                       </IconButton>
                   </Grid>
           
      </Grid>
                      
                </CardContent>
                
     </Card>
     </>

    );
}