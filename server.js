const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000
const dotenv = require('dotenv')
const bodyParser = require('body-parser')
app.use(bodyParser.json())
app.use(cors())
dotenv.config()
const { MongoClient } = require('mongodb');
const res = require('express/lib/response')
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'passop';
client.connect()
const db = client.db(dbName)
//Get all the passwords 
app.get('/', async (req, res) => {
    const collection = db.collection('passwords')
    const findResult = await collection.find({}).toArray();
    // console.log(findResult)
    res.json(findResult)
})
app.get('/hi', (req, res) => {
    res.send('Hello World!')
})
// save a password
app.post('/', async (req, res) => {
    const password=req.body
    const collection = db.collection('passwords')
    const findResult = await collection.insertOne(password)
    res.send({success:true,result:findResult})
})
//Delete a password
app.delete('/',async (req,res)=>{
    const password=req.body.id
    const collection = db.collection('passwords')
    const findResult = await collection.deleteOne({id:password})
    res.send({success:true,result:findResult})
})
//Update a password

app.listen(port, (res) => {
    console.log(`Example app listening on port https://localhost:${port}`)
    
})
