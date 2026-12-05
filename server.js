import app from "./app.js";
import connectToDB from "./database.js";
import dns from "node:dns/promises"
dns.setServers(["8.8.8.8","1.1.1.1"])

connectToDB();

app.listen(3000,()=>{
    console.log("server is running on port")
})

// 
// 