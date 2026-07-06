const express = require('express');
const app = express();

app.use(express.static('.'));
app.use(express.json());

let posts = [];

app.post('/post', (req, res) => {

    posts.push({
        text: req.body.text,
        likes: 0
    });

    res.send("Post Added");
});

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.post('/like/:id', (req, res) => {

    posts[req.params.id].likes++;

    res.send("Liked");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});