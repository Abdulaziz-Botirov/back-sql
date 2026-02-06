const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");

// Import routes
const userRouter = require("./routes/user.route");
const customerRoute = require("./routes/customer.route");
const carRoute = require("./routes/car.route");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// Routes
app.use("/users", userRouter);
app.use("/customers", customerRoute);
const carRoute = require("./routes/car.route");


// Swagger
setupSwagger(app);

sequelize.sync().then(() => {
  console.log("Bazaga ulandi");
  app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api-docs`);
  });
}).catch(err => {
  console.error("Baza xatosi:", err);
});
