const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const client = new MongoClient("mongodb://admin:admin@mongo:27017");

let db;

async function start() {
  await client.connect();
  db = client.db("testdb");
  console.log("Mongo Connected");
}
start();

// 🔐 SIGNUP → accounts collection
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const exists = await db.collection("accounts").findOne({ username });
  if (exists) return res.send("User already exists");

  const result = await db.collection("accounts").insertOne({ username, password });

  res.json({ message: "Signup successful", userId: result.insertedId });
});

// 🔐 LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await db.collection("accounts").findOne({ username, password });

  if (!user) return res.json({ message: "Invalid credentials" });

  res.json({ message: "Login successful", userId: user._id });
});

// ➕ ADD USER → users collection
app.post("/add", async (req, res) => {
  const { name, userId } = req.body;

  if (!userId) return res.status(401).send("Login required");

  await db.collection("users").insertOne({
    name,
    userId: new ObjectId(userId)
  });

  res.send("User added");
});

// 📥 GET USERS (only logged-in user data)
app.get("/users/:userId", async (req, res) => {
  const { userId } = req.params;

  const users = await db.collection("users")
    .find({ userId: new ObjectId(userId) })
    .toArray();

  res.json(users);
});

// 🗑️ DELETE
app.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;

  await db.collection("users").deleteOne({ _id: new ObjectId(id) });

  res.send("Deleted");
});

// ✏️ UPDATE
app.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  await db.collection("users").updateOne(
    { _id: new ObjectId(id) },
    { $set: { name } }
  );

  res.send("Updated");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});