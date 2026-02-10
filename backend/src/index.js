import { connectDB } from "./Db/connectDB.js";
import { app } from "./app.js";

const port = process.env.PORT || 4000;
connectDB()
.then(()=>{
  app.listen(port,() => {
    console.log(`http://localhost:${port}`);
  });
}).catch((e)=>{
  throw e
})

