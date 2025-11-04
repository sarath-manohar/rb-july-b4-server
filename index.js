// import jsonServer
const jsonServer =  require('json-server')
// create a server for resumeBuilder
const resumeServer= jsonServer.create()
// router
const router = jsonServer.router('db.json')
// middileware
const middileware= jsonServer.defaults()

// PORT
const PORT =3000 || process.env.PORT

// use middileware for json server

resumeServer.use(middileware)

// use router for client rquest
resumeServer.use(router)

resumeServer.listen(PORT,()=>{
    console.log(`ResumeBuilder-server started running at PORT:${PORT}... and waiting for client request`);
    
})
