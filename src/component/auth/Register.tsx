import { Box, TextField, Button, Container, Typography, Alert, Link, CircularProgress } from "@mui/material";
import { useNavigate } from 'react-router';
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import type { MessageType } from "../../types/AuthTypes";

export default function Register(){
    const navigate = useNavigate();
    const [form, setForm] = useState({
        email:'',
        password:'',
        firstName:'',
        lastName:'',
    })
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState<MessageType | null>(null)
    const { register, loading } = useAuth()

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(confirmPassword === form.password){
            const res = await register(form)
            if(res.success){
                navigate('/products');
            }
            else{
                console.log(e)
                let newMessage:MessageType = {
                text:res.error,
                status:"error"
                };
                setMessage(newMessage)
            }
        }
        else{
            let newMessage:MessageType = {
                text:"Your Confirm Password not Matched!",
                status:"error"
            };
            setMessage(newMessage)
        }
        setTimeout(() => {
            setMessage(null)
        }, 5000);
    }

    const handleForm = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setForm(prev => ({...prev, [e.target.name] : e.target.value}))
    }
    return(
      <Container maxWidth="sm" >
        {message?.status && (

        <Alert variant="filled" severity={message.status}>
            {message.text}
        </Alert>
        )}
        <Typography variant="h4" textAlign='center' sx={{mt:15}}>
        Register
        </Typography>
        <Box
        onSubmit={handleSubmit}
        component="form"
        sx={{ '& .MuiTextField-root': { m: 2}, display:'flex', flexDirection:'column' }}
        autoComplete="off"
        >
            <Box sx={{display:'flex'}} >
                <TextField
                required
                id="outlined-required"
                type = "text"
                label="First Name"
                name="firstName"
                onChange={(e:React.ChangeEvent<HTMLInputElement>) => {handleForm(e)}}
                defaultValue={form.firstName}
                />
                <TextField
                required
                id="outlined-required"
                type = "text"
                label="Last Name"
                name="lastName"
                onChange={(e:React.ChangeEvent<HTMLInputElement>) => {handleForm(e)}}
                defaultValue={form.lastName}
                />
            </Box>
            <TextField
            required
            id="outlined-required"
            label="Email"
            type = "email"
            name="email"
            onChange={(e:React.ChangeEvent<HTMLInputElement>) => {handleForm(e)}}
            defaultValue={form.email}
            /> 
            <TextField
            required
            id="outlined-required"
            type = "password"
            label="Password"
            name="password"
            onChange={(e:React.ChangeEvent<HTMLInputElement>) => {handleForm(e)}}
            defaultValue={form.password}
            />
            <TextField
            required
            id="outlined-required"
            type = "password"
            label="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            defaultValue={confirmPassword}
            />
            {loading?(
                <Box sx={{display:'flex', justifyContent:'center'}} >
                    <CircularProgress />
                </Box>
            ):(
            <Button variant="contained"
            sx={{ width:'50%', m:'10px auto', fontSize:'16px' }}
            type="submit"
            >
                Sign Up
            </Button>
            )   
        }
            <Typography variant="inherit" textAlign='center' >Already have an account ? <Link href='/login' >Login</Link></Typography>
        </Box>
    </Container>
    )
}