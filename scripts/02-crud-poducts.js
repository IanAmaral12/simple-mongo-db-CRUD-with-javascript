const database = db.getSiblingDB("didactic_store");
const products = database.getCollection("poducts");

print("\n== CRUD da colecao poducts ==");

products.deleteMany({ sku: "HEAD-900" });

print("\nCREATE");
const createResult = products.insertOne({
  name: "Headset Boreal",
  sku: "HEAD-900",
  category: "audio",
  price: 399.9,
  stock: 25,
  active: true,
});
printjson(createResult);

print("\nREAD");
printjson(products.findOne({ sku: "HEAD-900" }));
printjson(products.find({ active: true }).sort({ price: 1 }).limit(5).toArray());

print("\nUPDATE");
const updateResult = products.updateOne(
  { sku: "HEAD-900" },
  {
    $set: {
      price: 359.9,
      stock: 30,
      updatedAt: new Date(),
    },
  }
);
printjson(updateResult);
printjson(products.findOne({ sku: "HEAD-900" }));

print("\nDELETE");
const deleteResult = products.deleteOne({ sku: "HEAD-900" });
printjson(deleteResult);
printjson(products.findOne({ sku: "HEAD-900" }));