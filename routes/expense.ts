import express from 'express'
import { createExpense, getExpense, getCategories } from '../controllers/expense.js';


const router=express.Router();

router.post("/",createExpense);
router.get("/",getExpense);
router.get("/categories", getCategories);

export default router;
