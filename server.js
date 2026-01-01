import express from 'express'

//const express = require ('express')
const app = express()
 app.use(express.json())

app.post('/usuarios',(req,res) =>{
users.push(req.body)

})

app.get('/usuarios',(req,res) => {
    res.json(users)

})
app.listen (3000,() => console.log('server start')

)  
//criar API de usuarios, listar , editar , deletar
