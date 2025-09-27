import fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from "path";
import { fileURLToPath } from "url";
import { AsyncDatabase } from "promised-sqlite3";

const server = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
});

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = await AsyncDatabase.open("./sawhchiar.sqlite");

server.register(fastifyStatic, {
  root: path.join(__dirname, "public"),
  prefix: "/public/",
});

server.get("/api/sawhchiar", async function getSawhchiar(req, res) {
  const sawhchiarPromise = db.all(
    "SELECT sawhchiar_type_id, name, category, ingredients as description FROM sawhchiar_type"
  );
  const sawhchiarSizesPromise = db.all(
    `SELECT 
      sawhchiar_type_id as id, size, price
    FROM 
      sawhchiar
  `
  );

  const [sawhchiar, sawhchiarSizes] = await Promise.all([
    sawhchiarPromise,
    sawhchiarSizesPromise,
  ]);

  const responseSawhchiar = sawhchiar.map((sawhchiar) => {
    const sizes = sawhchiarSizes.reduce((acc, current) => {
      if (current.id === sawhchiar.sawhchiar_type_id) {
        acc[current.size] = +current.price;
      }
      return acc;
    }, {});
    return {
      id: sawhchiar.sawhchiar_type_id,
      name: sawhchiar.name,
      category: sawhchiar.category,
      description: sawhchiar.description,
      image: `/public/sawhchiar/${sawhchiar.sawhchiar_type_id}.jpg`,
      sizes,
    };
  });

  res.send(responseSawhchiar);
});

server.get("/api/sawhchiar-of-the-day", async function getSawhchiarOfTheDay(req, res) {
  const sawhchiars = await db.all(
    `SELECT 
      sawhchiar_type_id as id, name, category, ingredients as description
    FROM 
      sawhchiar_type`
  );

  const daysSinceEpoch = Math.floor(Date.now() / 86400000);
  const sawhchiarIndex = daysSinceEpoch % sawhchiars.length;
  const sawhchiar = sawhchiars[sawhchiarIndex];

  const sizes = await db.all(
    `SELECT
      size, price
    FROM
      sawhchiar
    WHERE
      sawhchiar_type_id = ?`,
    [sawhchiar.id]
  );

  const sizeObj = sizes.reduce((acc, current) => {
    acc[current.size] = +current.price;
    return acc;
  }, {});

  const responseSawhchiar = {
    id: sawhchiar.id,
    name: sawhchiar.name,
    category: sawhchiar.category,
    description: sawhchiar.description,
    image: `/public/sawhchiar/${sawhchiar.id}.jpg`,
    sizes: sizeObj,
  };

  res.send(responseSawhchiar);
});

server.get("/api/orders", async function getOrders(req, res) {
  const id = req.query.id;
  const orders = await db.all("SELECT order_id, date, time FROM orders");

  res.send(orders);
});

server.get("/api/order", async function getOrders(req, res) {
  const id = req.query.id;
  const orderPromise = db.get(
    "SELECT order_id, date, time FROM orders WHERE order_id = ?",
    [id]
  );
  const orderItemsPromise = db.all(
    `SELECT 
      t.sawhchiar_type_id as sawhchiarTypeId, t.name, t.category, t.ingredients as description, o.quantity, s.price, o.quantity * s.price as total, s.size
    FROM 
      order_details o
    JOIN
      sawhchiar s
    ON
      o.sawhchiar_id = s.sawhchiar_id
    JOIN
      sawhchiar_type t
    ON
      s.sawhchiar_type_id = t.sawhchiar_type_id
    WHERE 
      order_id = ?`,
    [id]
  );

  const [order, orderItemsRes] = await Promise.all([
    orderPromise,
    orderItemsPromise,
  ]);

  const orderItems = orderItemsRes.map((item) =>
    Object.assign({}, item, {
      image: `/public/sawhchiar/${item.sawhchiarTypeId}.jpg`,
      quantity: +item.quantity,
      price: +item.price,
    })
  );

  const total = orderItems.reduce((acc, item) => acc + item.total, 0);

  res.send({
    order: Object.assign({ total }, order),
    orderItems,
  });
});

server.post("/api/order", async function createOrder(req, res) {
  const { cart } = req.body;

  const now = new Date();
  // forgive me Date gods, for I have sinned
  const time = now.toLocaleTimeString("en-US", { hour12: false });
  const date = now.toISOString().split("T")[0];

  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    res.status(400).send({ error: "Invalid order data" });
    return;
  }

  try {
    await db.run("BEGIN TRANSACTION");

    const result = await db.run(
      "INSERT INTO orders (date, time) VALUES (?, ?)",
      [date, time]
    );
    const orderId = result.lastID;

    const mergedCart = cart.reduce((acc, item) => {
      const id = item.sawhchiar.id;
      const size = item.size.toLowerCase();
      if (!id || !size) {
        throw new Error("Invalid item data");
      }
      const sawhchiarId = `${id}_${size}`;

      if (!acc[sawhchiarId]) {
        acc[sawhchiarId] = { sawhchiarId, quantity: 1 };
      } else {
        acc[sawhchiarId].quantity += 1;
      }

      return acc;
    }, {});

    for (const item of Object.values(mergedCart)) {
      const { sawhchiarId, quantity } = item;
      await db.run(
        "INSERT INTO order_details (order_id, sawhchiar_id, quantity) VALUES (?, ?, ?)",
        [orderId, sawhchiarId, quantity]
      );
    }

    await db.run("COMMIT");

    res.send({ orderId });
  } catch (error) {
    req.log.error(error);
    await db.run("ROLLBACK");
    res.status(500).send({ error: "Failed to create order" });
  }
});

server.get("/api/past-orders", async function getPastOrders(req, res) {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const pastOrders = await db.all(
      "SELECT order_id, date, time FROM orders ORDER BY order_id DESC LIMIT ? OFFSET ?",
      [limit, offset]
    );
    res.send(pastOrders);
  } catch (error) {
    req.log.error(error);
    res.status(500).send({ error: "Failed to fetch past orders" });
  }
});

server.get("/api/past-order/:order_id", async function getPastOrder(req, res) {
  
  const orderId = req.params.order_id;

  try {
    const order = await db.get(
      "SELECT order_id, date, time FROM orders WHERE order_id = ?",
      [orderId]
    );

    if (!order) {
      res.status(404).send({ error: "Order not found" });
      return;
    }

    const orderItems = await db.all(
      `SELECT 
        s.sawhchiar_type_id as sawhchiarTypeId, t.name, t.category, t.ingredients as description, o.quantity, s.price, o.quantity * s.price as total, s.size
      FROM 
        order_details o
      JOIN
        sawhchiar s
      ON
        o.sawhchiar_id = s.sawhchiar_id
      JOIN
        sawhchiar_type t
      ON
        s.sawhchiar_type_id = t.sawhchiar_type_id
      WHERE 
        o.order_id = ?`,
      [orderId]
    );

    const formattedOrderItems = orderItems.map((item) =>
      Object.assign({}, item, {
        image: `/public/sawhchiar/${item.sawhchiarTypeId}.jpg`,
        quantity: +item.quantity,
        price: +item.price,
      })
    );

    const total = formattedOrderItems.reduce(
      (acc, item) => acc + item.total,
      0
    );

    res.send({
      order: Object.assign({ total }, order),
      orderItems: formattedOrderItems,
    });
  } catch (error) {
    req.log.error(error);
    res.status(500).send({ error: "Failed to fetch order" });
  }
});

server.post("/api/contact", async function contactForm(req, res) {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400).send({ error: "All fields are required" });
    return;
  }

  req.log.info(`Contact Form Submission:
    Name: ${name}
    Email: ${email}
    Message: ${message}
  `);

  res.send({ success: "Message received" });
});

const start = async () => {
  try {
    await server.listen({ port: PORT });
    console.log(`Server listening on port ${PORT}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
