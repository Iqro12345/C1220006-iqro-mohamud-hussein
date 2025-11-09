const { MongoClient } = require("mongodb");
const client = new MongoClient(
  "mongodb+srv://iqro:iqruush@iq.pjzz0ls.mongodb.net/?appName=IQ"
);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("University");
    const stdnts = db.collection("student");
    ``;

    // ---------insert one document---------
    const result = await stdnts.insertOne({
      name: "Sihaam Khaalid",
      age: 21,
      department: "Public Administration",
    });
    console.log("Inserted document with _id:", result.insertedId);

    //    // ---------- insert many documents----------
    const insertManyResult = await stdnts.insertMany([
      { name: "Qaali", age: 19, department: "Internal medicine" },
      { name: "Yusro", age: 24, department: "Lab" },
      { name: "Nasri", age: 19, department: "Data Science" },
      { name: " Abdi", age: 18, department: "Xamaali" },
      { name: "Geedi ahmed", age: 17, department: "LAW" },
      { name: "Ahmed", age: 17, department: "LAW" },
      { name: "Shirwac hassan", age: 17, department: "LAW" },
    ]);
    console.log("Inserted many Students1IDs:", insertManyResult.insertedIds);

    // // ---------- update one----------
    const updateOneResult = await stdnts.updateOne(
      { name: "Farxiyo" }, // filter
      { $set: { age: 25 } } // update
    );
    console.log("Updated one document:", updateOneResult.modifiedCount);

    // // // ---------- update many----------
    const updateManyResult = await stdnts.updateMany(
      { department: "LAW" },
      { $set: { department: "Computer application" } }
    );
    console.log("Updated many documents:", updateManyResult.modifiedCount);

    // // // ---------- delete one----------
    const deleteOneResult = await stdnts.deleteOne({ name: "Daadir" });
    console.log("Deleted one document:", deleteOneResult.deletedCount);

    // // // // ---------- delete many ----------
    const delmany = await stdnts.deleteMany({
      department: "Computer Engineering",
    });
    console.log(delmany.deletedCount, "documents deleted.");

    // // // ---------- find all stdnts----------
    const allStudents1 = await stdnts.find().toArray();
    console.log("All stdnts:", allStudents1);

    // // // ---------- find with filter----------
    const filteredStudents1 = await stdnts
      .find({
        age: { $gte: 25 },
      })
      .toArray();
    console.log("stdnts age >=25:", filteredStudents1);

    // // ---------- find with projection----------
    const projectedStudents1 = await stdnts
      .find({}, { projection: { name: 1, department: 1, _id: 0 } })
      .toArray();
    console.log("Projected stdnts (name & departments):", projectedStudents1);
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  } finally {
    await client.close();
  }
}
run();
