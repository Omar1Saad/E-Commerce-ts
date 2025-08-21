import { Alert, Button, Card, CardActions,
    CardContent, Fab, Container, Grid, Dialog, DialogContent, DialogActions, Box, TextField, 
    Snackbar, Typography, Backdrop, CircularProgress
 } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import React, { useEffect, useState } from 'react'
import { productAPI } from '../service/api';
import type { PrudectResponse, ProductRequste } from '../types/ProductsTypes';
import type { MessageType } from '../types/AuthTypes';


// const getProducts = async()=>{
//     const response = await productAPI.getProducts()
//     return response.data
// }

export default function Products(){
    const [products, setProducts] = useState<PrudectResponse[] | null>()
    const [admin, setAdmin] = useState(false)
    const [openFormCreate, setOpenFormCreate] = useState(false)
    const [openFormUpdate, setOpenFormUpdate] = useState(false)
    const [idProduct, setIdProduct] = useState<string|null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState<MessageType|null>()
    const [dataForm, setDataForm] = useState<ProductRequste>({
        name:'',
        description:'',
        price:0
    })
    useEffect(()=>{
        getData()
        getUserRole()

    },[])
    

    const handleOpenFormCreate = ()=>{
        setOpenFormCreate(true)
    }
    const handleCloseFormCreate = ()=>{
        setTimeout(() => {
            setDataForm({
                name:'',
                description:'',
                price:0
            })
        }, 500);
        setOpenFormCreate(false)
    }
    const handleOpenFormUpdate = (product:PrudectResponse) =>{
        let newData = {
        name : product.name,
        price : product.price,
        description : product.description
    }
        setDataForm(newData)
        setIdProduct(product.id)
        setOpenFormUpdate(true)
    }
    const handleCloseFormUpdate = ()=>{
        setTimeout(() => {
            setDataForm({
                name:'',
                description:'',
                price:0
            })
        }, 500);
        setOpenFormUpdate(false)
    }
    const getUserRole = ()=>{
        let userData = JSON.parse(localStorage.getItem('user') || '')
        if(userData?.role === 'SUPER_ADMIN'){
            setAdmin(true)
        }
    }
    const getData = async ()=>{
        setIsLoading(true)
        try{
            const response = await productAPI.getProducts()
            if(response.data?.data){
                let data = response.data.data
                setProducts(data.data)
            }
        }catch(e){
            console.log(e)
            return (<Alert variant="filled" severity='error'>
                        No Data
                    </Alert>)
        }finally{
            setIsLoading(false)
        }
    }
    
    const createProduct = async ()=>{
        setIsLoading(true)
    
        try{
            if(dataForm){
                const response = await productAPI.createProduct(dataForm)
                if(response.status === 201){
                    let newMessage:MessageType = {
                        status : "success",
                        text : "Created Was successfully!"
                    }
                    setMessage(newMessage)
                    getData()
                }
                else{
                    let newMessage:MessageType = {
                        status : "error",
                        text : "Failed to Create Product"
                    }
                    setMessage(newMessage)
                }
            }
        }catch(e){
            console.log(e)
        }finally{
            setIsLoading(false)
            setTimeout(()=>{
                setMessage(null)
            },5000)
        }
    }

    const UpdateProduct = async ()=>{
        setIsLoading(true)
        try{
            if(dataForm && idProduct){
                const response = await productAPI.updateProduct(idProduct, dataForm)
                if(response.status === 200){
                     let newMessage:MessageType = {
                        status : "success",
                        text : "Update Was successfully!"
                    }
                    setMessage(newMessage)
                    getData()
                }
                else{
                   let newMessage:MessageType = {
                        status : "error",
                        text : "Failed to Update Product"
                    }
                    setMessage(newMessage)
                }
            }
        }catch(e){
            console.log(e)
        }finally{
            setIsLoading(false)
            setTimeout(()=>{
                setMessage(null)
            },5000)
        }
    }

    const deleteProduct = async (id:string)=>{
        setIsLoading(true)
        try{
            const res = await productAPI.daleteProduct(id)
            console.log(res)
            getData()
        }catch(e){
            console.log(e)
        }finally{
            setIsLoading(false)
        }
    }
    const handleSubmitUpdate = (e:React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if(dataForm){
            UpdateProduct()
        }
        setIdProduct(null)
    }

    const handleSubmitCreate = (e:React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if(dataForm){
            createProduct()
        }
    }

    return(
        <Container maxWidth='lg' >
            <Backdrop
            sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
            open={isLoading}
            >
                <CircularProgress color="inherit" />
            </Backdrop>
            {message?.status && (
            <Alert variant="filled" severity={message.status}>
                {message.text}
            </Alert>
            )}
            <Grid container spacing={2} >
                {products?.map((product)=>(
                    <Grid sx={{m:'20px auto'}} key={product.id} size={{sm:12, md:6, lg:4}} >
                        <Card elevation={8} sx={{ width: 345 }} >
                            {/* <CardMedia
                            component='img'
                            image={product.imageUrl}
                            height={'280'}
                            /> */}
                            <CardContent>
                                <Typography variant='h6' >
                                    {product.name}
                                </Typography>
                                <Typography variant='h6' >
                                    {product.id}
                                </Typography>
                                <Typography variant='body2' >
                                    {product.description}
                                </Typography>
                                <Typography variant='h6' textAlign='end' sx={{color:'#305cd6ff'}} >
                                    {product.price}$
                                </Typography>
                            </CardContent>
                            <CardActions>
                                < Button variant='contained' fullWidth >
                                    Buy
                                </Button>
                            </CardActions>
                            {admin && (
                            <CardActions>
                                <Button onClick={()=> deleteProduct(product.id)} variant='outlined' color='error' fullWidth >
                                    Delete
                                </Button>
                                <Button onClick={()=> handleOpenFormUpdate(product)}

                                 variant='outlined' color='success' fullWidth >
                                    Update
                                </Button>
                                <Dialog onClose={handleCloseFormUpdate} open={openFormUpdate}>
                                    <DialogContent>
                                        <Box
                                        onSubmit={handleSubmitUpdate}
                                        component="form"
                                        sx={{ '& .MuiTextField-root': { m: 1, }, display:'flex', flexDirection:'column', }}
                                        >
                                            <TextField
                                            label="Name"
                                            required
                                            maxRows={4}
                                            variant="filled"
                                            name='name'
                                            defaultValue={dataForm.name}
                                            onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}
                                            />

                                            <TextField
                                            label="Price"
                                            variant="filled"
                                            required
                                            type='number'
                                            name='price'
                                            defaultValue={dataForm.price}
                                            onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}

                                            />

                                            <TextField
                                            id="filled-multiline-static"
                                            label="Description"
                                            required
                                            name='description'
                                            defaultValue={dataForm.description}
                                            onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}
                                            multiline
                                            rows={4}
                                            variant="filled"
                                            />
                                            <Button type='submit' onClick={handleCloseFormUpdate} variant='contained' >
                                                Update
                                            </Button>
                                        </Box>
                                    </DialogContent>
                                    <DialogActions>

                                    </DialogActions>
                                </Dialog>
                            </CardActions>
                            )}
                        </Card>
                    </Grid>
                ))}
            </Grid>
            {admin && (
                <Snackbar
                open={true}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                >
                    <Fab
                    onClick={handleOpenFormCreate}
                        sx={(theme) => ({
                            position: 'absolute',
                            bottom: theme.spacing(2),
                            right: theme.spacing(2),
                        })}
                        >
                        <AddIcon />
                    </Fab>
                </Snackbar>
            )}
            <Dialog onClose={handleCloseFormCreate} open={openFormCreate}>
                <DialogContent>
                    <Box
                    onSubmit={handleSubmitCreate}
                    component="form"
                    sx={{ '& .MuiTextField-root': { m: 1, }, display:'flex', flexDirection:'column', }}
                    >
                        <TextField
                        label="Name"
                        required
                        maxRows={4}
                        variant="filled"
                        name='name'
                        defaultValue={dataForm.name}
                        onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}
                        />

                        <TextField
                        label="Price"
                        variant="filled"
                        required
                        type='number'
                        name='price'
                        defaultValue={dataForm.price}
                        onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}

                        />

                        <TextField
                        id="filled-multiline-static"
                        label="Description"
                        required
                        name='description'
                        defaultValue={dataForm.description}
                        onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setDataForm(prev => ({...prev, [e.target.name] : e.target.value}))}
                        multiline
                        rows={4}
                        variant="filled"
                        />
                        <Button type='submit' onClick={handleCloseFormCreate} variant='contained' >
                            Add
                        </Button>
                    </Box>
                </DialogContent>
                <DialogActions>

                </DialogActions>
            </Dialog>
            
        </Container>
    )
}