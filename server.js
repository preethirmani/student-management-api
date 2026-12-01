import express from 'express'
import studentRouter from './routes/StudentRoutes.js';

const app = express();
const PORT = 3000


app.use(express.json());
app.use('/students', studentRouter);

app.get('/', (req, res) => {
    res.send('Student Management API started...')
})


app.listen(PORT, () => {
    console.log(`Server listening in PORT ${PORT}`);
})