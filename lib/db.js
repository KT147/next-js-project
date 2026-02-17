import { MongoClient } from "mongodb";

export async function connectToDatabase() {
  try {
    const client = await MongoClient.connect(
      "mongodb+srv://kevinkirjutabkoodi_db_user:VE8IVbg8BxuJOuTx@cluster0.nmb4uc9.mongodb.net/meetups?appName=Cluster0"
    );
    return client;
  } catch (err) {
    console.log("Connecting to database failed");
  }
}