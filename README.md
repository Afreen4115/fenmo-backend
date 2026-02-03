💰 Expense Tracker API
A production-ready RESTful API for managing personal expenses, built with Express, TypeScript, and Neon PostgreSQL.

🚀 Key Features
Idempotent POST Entries: Prevents duplicate expense creation during network retries using unique request_id constraints.

Safe Currency Handling: Uses NUMERIC(12, 2) to ensure mathematical precision for money.

Efficient Filtering: Optimized endpoints to filter by category and sort by date (newest first).

Global Error Handling: Centralized TryCatch wrapper and ErrorHandler for consistent API responses.

🛠 Tech Stack
Runtime: Node.js

Framework: Express with TypeScript

Database: Neon (Serverless PostgreSQL)


📡 API Endpoints
POST /api/expenses
Creates a new expense entry.

Body: { amount, category, description, date, request_id }.

Note: request_id is required for idempotency.

GET /api/expenses
Retrieves a list of expenses.


Query Params:

category: Filter by category (e.g., ?category=Food).

sort: Use date_desc for newest first.

GET /api/catgories 
Retrives a list of categories

⚙️ Setup
Run npm install.

Create a .env file with PORT and DB_URL.

Run npm run dev to start the development server.
