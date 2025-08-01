import app from './backend/app.js'

const port = 3000;
const webAdress = `http://localhost:${port}`;

app.listen(port, () => console.log(`Server running at ${webAdress}`));