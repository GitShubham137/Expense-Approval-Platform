import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use("/user", userRoutes);

app.get("/", (req, res) => {
    return res.status(200).json({ message: "Hello World!" });
});


app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});