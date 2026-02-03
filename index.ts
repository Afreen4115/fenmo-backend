import app from './app.js';
import dotenv from 'dotenv'
import { initDb } from './utils/initDbFunc.js';

dotenv.config();

const PORT = process.env.PORT;

initDb().then(()=>{
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
});


