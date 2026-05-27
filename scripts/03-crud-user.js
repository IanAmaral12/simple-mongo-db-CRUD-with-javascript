const database = db.getSiblingDB("didactic_store");
const users = database.getCollection("user");

print("\n== CRUD da colecao user ==");

users.deleteMany({ email: "carla.oliveira@example.com" });

print("\nCREATE");
const createResult = users.insertOne({
  name: "Carla Oliveira",
  email: "carla.oliveira@example.com",
  city: "Curitiba",
  loyaltyPoints: 45,
  active: true,
  createdAt: new Date(),
});
printjson(createResult);

print("\nREAD");
printjson(users.findOne({ email: "carla.oliveira@example.com" }));
printjson(users.find({ active: true }).sort({ loyaltyPoints: -1 }).toArray());

print("\nUPDATE");
const updateResult = users.updateOne(
  { email: "carla.oliveira@example.com" },
  {
    $inc: { loyaltyPoints: 30 },
    $set: { city: "Florianopolis", updatedAt: new Date() },
  }
);
printjson(updateResult);
printjson(users.findOne({ email: "carla.oliveira@example.com" }));

print("\nDELETE");
const deleteResult = users.deleteOne({ email: "carla.oliveira@example.com" });
printjson(deleteResult);
printjson(users.findOne({ email: "carla.oliveira@example.com" }));