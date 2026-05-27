const database = db.getSiblingDB("didactic_store");
const users = database.getCollection("user");
const products = database.getCollection("poducts");
const orders = database.getCollection("orders");

print("\n== CRUD da colecao orders ==");

orders.deleteMany({ orderNumber: "ORD-2001" });

const user = users.findOne({ email: "ana.silva@example.com" });
const product = products.findOne({ sku: "MOUS-002" });

if (!user || !product) {
  throw new Error("Execute primeiro o script scripts/01-seed.js para criar os dados base.");
}

print("\nCREATE");
const createResult = orders.insertOne({
  orderNumber: "ORD-2001",
  userId: user._id,
  items: [
    {
      productId: product._id,
      sku: product.sku,
      quantity: 2,
      unitPrice: product.price,
    },
  ],
  total: product.price * 2,
  status: "created",
  createdAt: new Date(),
});
printjson(createResult);

print("\nREAD");
printjson(orders.findOne({ orderNumber: "ORD-2001" }));
printjson(orders.find({ status: { $in: ["created", "paid"] } }).sort({ createdAt: -1 }).toArray());

print("\nUPDATE");
const updateResult = orders.updateOne(
  { orderNumber: "ORD-2001" },
  {
    $set: {
      status: "paid",
      paidAt: new Date(),
    },
  }
);
printjson(updateResult);
printjson(orders.findOne({ orderNumber: "ORD-2001" }));

print("\nDELETE");
const deleteResult = orders.deleteOne({ orderNumber: "ORD-2001" });
printjson(deleteResult);
printjson(orders.findOne({ orderNumber: "ORD-2001" }));