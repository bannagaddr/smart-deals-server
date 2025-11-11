// all dependency import
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

// express app setup
const app = express();
const port = process.env.PORT || 3000;

// middleware setup
app.use(cors());
app.use(express.json());

// MongoDB connection setup
// mongodb database url
const uri =
  "mongodb+srv://smartDealsDb:Lc4NOsdv7IKMTL39@devcluster.bxh9yyl.mongodb.net/?appName=DevCluster";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

//  main async function (database connect + API route define)
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const db = client.db("smart_db");
    const productsCollection = db.collection("products");

    // create new data
    app.post("/products", async (req, res) => {
      const newProduct = req.body;
      const result = await productsCollection.insertOne(newProduct);
      res.send(result);
    });

    // red or get all current data
    app.get("/products", async (req, res) => {
      const cursor = productsCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    // red or get one current data
    app.get("/products/:id", async (req, res) => {
      const proId = req.params.id;
      const query = { _id: new ObjectId(proId) };
      const result = await productsCollection.findOne(query);
      res.send(result);
    });

    // updated or edited current data
    app.patch("/products/:id", async (req, res) => {
      const proId = req.params.id;
      const updatedProduct = req.body;
      const query = { _id: new ObjectId(proId) };
      const updateSet = {
        $set: {
          name: updatedProduct.name,
          price: updatedProduct.price,
        },
      };
      const result = await productsCollection.updateOne(query, updateSet);
      res.send(result);
    });

    // delete current data
    app.delete("/products/:id", async (req, res) => {
      // this is the path id
      const proId = req.params.id;
      const query = { _id: new ObjectId(proId) };
      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

// root route
app.get("/", (req, res) => {
  res.send("start server is running");
});

// server listen
app.listen(port, () => {
  console.log(`smart server is running on port: ${port}`);
});
