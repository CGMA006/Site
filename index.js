const express = require('express');
const path = require('path');
const authRouter = require('./Routers/router.js');

const app = express();
const PORT = 3500;


app.use(express.static(path.join(__dirname, 'Views')));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// get router (its a routehandler to be exact)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Views', 'index.html'));
});

// post router (dont need to define since its already done)
app.use('/', authRouter);




app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
