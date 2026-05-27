const database = db.getSiblingDB("didactic_store");

print("\n== Limpando colecoes didaticas ==");
database.getCollection("poducts").drop();
database.getCollection("user").drop();
database.getCollection("orders").drop();

print("\n== Criando documentos base ==");
const products = database.getCollection("poducts");
const users = database.getCollection("user");
const orders = database.getCollection("orders");

const productDocs = [
  {
    name: "Notebook Atlas 14",
    sku: "NOTE-001",
    category: "informatica",
    price: 4599.9,
    stock: 12,
    active: true,
  },
  {
    name: "Mouse Lunar Wireless",
    sku: "MOUS-002",
    category: "acessorios",
    price: 149.9,
    stock: 40,
    active: true,
  },
  {
    name: "Teclado Nimbus RGB",
    sku: "TECL-003",
    category: "acessorios",
    price: 289.9,
    stock: 18,
    active: true,
  },
];

const userDocs = [
  {
    name: "Ana Silva",
    email: "ana.silva@example.com",
    city: "Sao Paulo",
    loyaltyPoints: 120,
    active: true,
  },
  {
    name: "Bruno Costa",
    email: "bruno.costa@example.com",
    city: "Belo Horizonte",
    loyaltyPoints: 80,
    active: true,
  },
];

const insertedProducts = products.insertMany(productDocs);
const insertedUsers = users.insertMany(userDocs);

const ordersDocs = [
  {
    orderNumber: "ORD-1001",
    userId: insertedUsers.insertedIds[0],
    items: [
      {
        productId: insertedProducts.insertedIds[0],
        sku: "NOTE-001",
        quantity: 1,
        unitPrice: 4599.9,
      },
      {
        productId: insertedProducts.insertedIds[1],
        sku: "MOUS-002",
        quantity: 1,
        unitPrice: 149.9,
      },
    ],
    total: 4749.8,
    status: "created",
    createdAt: new Date(),
  },
  {
    orderNumber: "ORD-1002",
    userId: insertedUsers.insertedIds[1],
    items: [
      {
        productId: insertedProducts.insertedIds[2],
        sku: "TECL-003",
        quantity: 2,
        unitPrice: 289.9,
      },
    ],
    total: 579.8,
    status: "paid",
    createdAt: new Date(),
  },
];

const insertedOrders = orders.insertMany(ordersDocs);

print("Colecao poducts:");
printjson(products.find().toArray());
print("Colecao user:");
printjson(users.find().toArray());
print("Colecao orders:");
printjson(orders.find().toArray());

print("\n== Seed finalizado ==");
printjson({
  poducts: insertedProducts.insertedIds,
  user: insertedUsers.insertedIds,
  orders: insertedOrders.insertedIds,
});