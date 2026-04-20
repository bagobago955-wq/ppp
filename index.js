const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.get('/my-project', (req, res) => {
    res.render('my-project');
});

app.get('/project-detail', (req, res) => {
    res.render('project-detail');
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});