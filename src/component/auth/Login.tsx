import { Container, Alert, Typography, Box, TextField, Button, CircularProgress, Link } from "@mui/material"
import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { useNavigate } from 'react-router';
import type { MessageType } from "../../types/AuthTypes";


export default function Login(){
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState<MessageType | null>(null)
    const {loading, login } = useAuth()

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const res = await login({email, password})
        if(res.success){
            console.log('success')
            navigate('/products');
        }
        else{
            let newMessage:MessageType = {
                text:res.error,
                status:"error"
            };
            setMessage(newMessage)
        }
        setTimeout(() => {
            setMessage(null)
        }, 5000);
    }

    return(
        <Container maxWidth="sm" >
        {message?.status && (

        <Alert variant="filled" severity={message.status}>
            {message.text}
        </Alert>
        )}
        <Typography variant="h4" textAlign='center' sx={{mt:15}}>
        Login
        </Typography>
        <Box
        onSubmit={handleSubmit}
        component="form"
        sx={{ '& .MuiTextField-root': { m: 2}, display:'flex', flexDirection:'column' }}
        autoComplete="off"
        >
            <TextField
            required
            id="outlined-required"
            label="Email"
            type = "email"
            onChange={(e)=>{setEmail(e.target.value)}}
            defaultValue={email}
            /> 
            <TextField
            required
            id="outlined-required"
            type = "password"
            label="Password"
            onChange={(e)=>{setPassword(e.target.value)}}
            defaultValue={password}
            />
            {loading?(
                <Box sx={{display:'flex', justifyContent:'center'}} >
                    <CircularProgress />
                </Box>
            ):(
            <Button 
            variant="contained"
            sx={{ width:'50%', m:'10px auto', fontSize:'16px' }}
            type="submit"            >
                Login
            </Button>
            )   
        }
            <Typography variant="inherit" textAlign='center' >You don't have an account ? <Link href='/register' >Sign Up</Link></Typography>
        </Box>
    </Container>
    )

}