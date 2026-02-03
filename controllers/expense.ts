import { Request, Response } from 'express';
import { sql } from '../utils/db.js';
import ErrorHandler from "../utils/errorHandler.js";
import { TryCatch } from "../utils/TryCatch.js"

export const createExpense = TryCatch(async (req: Request, res: Response) => {
   const { amount, category, description, date, request_id } = req.body;

   if (!amount || !category || !date) {
    throw new ErrorHandler(400, "Missing required fields: amount, category, and date are mandatory")
   }

   // First, check if category exists, if not create it
   let categoryResult = await sql`
      SELECT id FROM categories WHERE name = ${category}
   `;

   let categoryId;
   if (categoryResult.length === 0) {
      // Category doesn't exist, create it
      const newCategory = await sql`
         INSERT INTO categories (name) VALUES (${category}) RETURNING id
      `;
      categoryId = newCategory[0].id;
   } else {
      categoryId = categoryResult[0].id;
   }

   const result = await sql`
      INSERT INTO expenses (amount, category_id, description, date, request_id)
      VALUES (${amount}, ${categoryId}, ${description}, ${date}, ${request_id})
      ON CONFLICT (request_id) DO UPDATE SET
         amount = EXCLUDED.amount,
         category_id = EXCLUDED.category_id,
         description = EXCLUDED.description,
         date = EXCLUDED.date
      RETURNING *;
    `;

    res.json({
        message: "Expense created successfully!",
        expense: result[0]
    });
})

export const getExpense = TryCatch(async (req: Request, res: Response) => {
    const startTime = Date.now();
    console.log('Starting GET expense request');

    const { category, sort } = req.query;

    let result;

    if (category) {
        console.log(`Querying expenses for category: ${category}`);
        result = await sql`
            SELECT e.*, c.name as category
            FROM expenses e
            JOIN categories c ON e.category_id = c.id
            WHERE c.name = ${category as string}
            ORDER BY e.date DESC, e.created_at DESC;
        `;
    } else {
        console.log('Querying all expenses');
        result = await sql`
            SELECT e.*, c.name as category
            FROM expenses e
            JOIN categories c ON e.category_id = c.id
            ORDER BY e.date DESC, e.created_at DESC;
        `;
    }

    const queryTime = Date.now() - startTime;
    console.log(`Query completed in ${queryTime}ms, returned ${result.length} records`);

    res.json({
        success: true,
        count: result.length,
        expenses: result,
        queryTime: `${queryTime}ms`
    });
});

export const getCategories = TryCatch(async (req: Request, res: Response) => {
    const result = await sql`
        SELECT id, name, created_at
        FROM categories
        ORDER BY name ASC;
    `;

    res.json({
        success: true,
        count: result.length,
        categories: result
    });
});