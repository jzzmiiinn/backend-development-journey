import express from "express";
import fs from "node:fs/promises";

const app = express();
const PORT = 3000;

app.use(express.json());

const data = await fs.readFile("posts.json", "utf-8");
const posts = JSON.parse(data);

function getAllPosts() {
  return posts;
}

async function getPostById(id) {
  const post = posts.find((post) => post.id === id);
  if (!post) {
    throw new Error("Post not found");
  }
  return post;
}

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/posts", async (req, res) => {
  try {
    const allPosts = await getAllPosts();
    res.json(allPosts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/posts/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const post = await getPostById(id);
    res.json(post);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { title, content, author, category } = req.body;

    if (!title || !content || !author || !category) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    const id =
      posts.length > 0 ? Math.max(...posts.map((post) => post.id)) + 1 : 1;

    const newPost = {
      id,
      title,
      content,
      author,
      category,
    };

    const updatedPosts = [...posts, newPost];

    await fs.writeFile("posts.json", JSON.stringify(updatedPosts, null, 2));

    posts.push(newPost);

    res.status(201).json({
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.delete("/posts/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex === -1) {
      return res.status(404).json({ error: "Post not found" });
    }
    const deletedPost = posts.splice(postIndex, 1)[0];
    await fs.writeFile("posts.json", JSON.stringify(posts, null, 2));
    res.json({
      message: "Post deleted successfully",
      post: deletedPost,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
