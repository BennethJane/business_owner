const express = require('express')
const app = express()
const PORT = 9999
const sequelize = require('./database/database')
const ownerRouter = require('./router/ownerRouter')
const storeRouter = require('./router/storeRouter')
app.use(express.json())
app.use(ownerRouter)
app.use(storeRouter)

const database = async()=>{
    try {
        await sequelize.authenticate()
        console.log('connection established successfully');
        
    } catch (error) {
        console.log('unable to connect:', error.message);
        
    }
}

database()

app.listen(PORT, ()=>{
    console.log('app is listening on port:', PORT);
    
})




