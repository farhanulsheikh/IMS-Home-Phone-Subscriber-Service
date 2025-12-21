const app = require('./app.js')

const port = 3000



 app.listen(port,()=>{
    console.log(`Listening on Port ${port}`)
    console.log('http://localhost:3000/ims/subscriber/')
 })