const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
var methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")));
const { v4: uuidv6 } = require("uuid");

let posts = [
  {
    id: uuidv6(),
    username: "SreejaReddi",
    content: "Iam  Currently working on the project , MediSakhi!",
  },
  {
    id: uuidv6(),
    username: "RubyReddi",
    content: "I Love Eating Chicken Biryani , its all time favourite",
  },
  {
    id: uuidv6(),
    username: "Harsha_sha",
    content: "Met my childhood Buddies yesterday ! felt like nostalgia",
  },
];
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let id = uuidv6();
  let { username, content } = req.body;
  posts.push({ id, username, content });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs", { post });
  console.log(post);
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newcon = req.body.content;
  let post = posts.find((p) => id === p.id);
  post.content = newcon;
  console.log(post);
  res.redirect("/posts");
});
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});
app.listen(port, () => {
  console.log(`app is listening on port ${port}`);
});
