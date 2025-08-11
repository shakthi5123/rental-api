import express from "express"
import propertiesRouter from "./routes/properties.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/properties", propertiesRouter)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});



