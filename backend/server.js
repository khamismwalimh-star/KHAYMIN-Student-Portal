const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'KHAYMIN Student Portal Backend is running successfully!'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Backend is connected and working!'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});