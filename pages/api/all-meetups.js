import { connectToDatabase } from "../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "GET") {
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

  try {
    const db = client.db();

    const meetups = await db.collection("meetups").find().toArray();
    res.status(200).json({ message: "Success", meetups });
  } catch (err) {
    res.status(500).json({ message: "Getting meetups failed" });
  }
  client.close()
}
