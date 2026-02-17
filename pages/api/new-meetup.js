import { connectToDatabase } from "../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return;
  }
  const data = req.body;
  const { title, image, address, description } = data;

  if (!title || !image || !address || !description) {
    res.status(422).json({ message: "Invalid input" });
    return;
  }

  let client;

  try {
    client = await connectToDatabase();
  } catch (err) {
    res.status(500).json({ message: "Connecting to database failed" });
    console.log(err);
    return;
  }

  const db = client.db();
  const meetupsCollection = db.collection("meetups");
  const result = await meetupsCollection.insertOne({
    title,
    image,
    address,
    description,
  });

  console.log(result);

  res.status(201).json({ message: "Successfully added a new event" });
  client.close();
}
