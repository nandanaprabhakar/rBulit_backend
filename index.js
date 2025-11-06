// import json-server
const jsonServer=require('json-server')

//2.create server using jsonServer
const rbuliderServer=jsonServer.create()

//3.creation of middileware
const middleware=jsonServer.defaults()

//4.router setup
const router=jsonServer.router('db.json')

// 5.implementing use
rbuliderServer.use(middleware)
rbuliderServer.use(router)

// 6.port creation
const port=3000 || process.env.port

// 7.start server
rbuliderServer.listen(port,()=>{
    console.log("Resume Bulider Server running on the port "+port);
    
})


//To open this =>  npx json-server db.json