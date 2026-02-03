import express from 'express';
import cors from 'cors';
import expenseRoutes from "./routes/expense.js"


const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/expense",expenseRoutes);


export default app;