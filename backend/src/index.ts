import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createPool } from './config/database';

dotenv.config();
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended : true }));

const pool = createPool();

app.get('/api/health', (req: Request, res: Response) => {
    res.status(200).json({
        code: 'OK',
        message: 'Server is running',
        timeStamp: new Date().toISOString()
    });
});

app.use((req, res) => {
    res.status(404).json({ status: 'error', message: 'Not Found'});
});

app.listen(PORT, () => {
    console.log(`Backend Server running on port ${PORT}`);
});