import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

//Middleware
app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes);

//Error Handling Middleware
app.use(errorHandler);

//Create table before startng server
import createUserTable from "./data/createUserTable.js";
createUserTable();

//Testing POSTGRES Connection
app.get("/", async (req, res) => {
    console.log("Start");
    const result = await pool.query("SELECT current_database()");
    console.log("End");
    res.send(`The database name is : ${result.rows[0].current_database}`);
});


//Server running
app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});
