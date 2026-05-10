const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.urlencoded({ extended: true })); //middlewares
const { v4: uuidv4 } = require("uuid");

//react backend
app.use(cors());
app.use(express.json());

//Quora Array
let posts = [
  {
    id: uuidv4(),
    username: "rk",
    content: "i love development 1",
  },
  {
    id: uuidv4(),
    username: "ns",
    content: "i love development 2",
  },
  {
    id: uuidv4(),
    username: "rkns",
    content: "i love development 1,2",
  },
];

//home page route
app.get("/posts", (req, res) => {
  res.json(posts);
});

//create post route
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });

  res.json({
    message: "Post Created Successfully",
  });
});

//show post route
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.json(post);
});

//edit route
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;

    res.json({
        message: "Post Updated Successfully",
    });
});

app.listen("8080", () => {
  console.log("server is listening to port 8080");
});
