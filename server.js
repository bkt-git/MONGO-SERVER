const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const MONGO_URI = "mongodb://ewwbhav:Saymyname65339@ac-limvwe4-shard-00-00.re0t3gq.mongodb.net:27017,ac-limvwe4-shard-00-01.re0t3gq.mongodb.net:27017,ac-limvwe4-shard-00-02.re0t3gq.mongodb.net:27017/mydb?ssl=true&replicaSet=atlas-14m3xh-shard-0&authSource=admin&retryWrites=true&w=majority";

const client = new MongoClient(MONGO_URI);
client.connect();

app.post("/insert", async (req, res) => {
  try {
    const db = client.db("iot_data");
    await db.collection("sensor_logs").insertOne(req.body);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("Server running"));