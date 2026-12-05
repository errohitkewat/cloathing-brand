import app from "./app/app.js";
import { config } from "./config/config.js";
import { connectDb } from "./config/db.js";

const PORT = config.PORT;

await connectDb();

app.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`);
})
