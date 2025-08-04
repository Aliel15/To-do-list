const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

let todos = [];

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index", { todoItems: todos });
});

app.post("/add", (req, res) => {
    const item = req.body.newItem;
    if (item.trim()) {
        todos.push(item);
    }
    res.redirect("/");
});

app.post("/delete", (req, res) => {
    const index = parseInt(req.body.index);
    if (!isNaN(index)) {
        todos.splice(index, 1);
    }
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});