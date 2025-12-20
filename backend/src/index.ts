import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import departmentsRouter from './routes/departments';
import employeesRouter from './routes/employees';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/departments', departmentsRouter);
app.use('/employees', employeesRouter);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
