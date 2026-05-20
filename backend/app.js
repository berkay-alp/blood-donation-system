const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize =
  require("./config/database");

// Route'lar
const authRoutes =
  require("./routes/authRoutes");

const donationRoutes =
  require("./routes/donationRoutes");

// Swagger
const swaggerUi =
  require("swagger-ui-express");

const swaggerSpec =
  require("./config/swagger");

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

// API Route'lari
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/donations",
  donationRoutes
);

// Swagger
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// Test endpoint
app.get("/", (req, res) => {

  res.json({
    message:
      "Kan Bagis API Calisiyor",
  });

});

// Port
const PORT =
  process.env.PORT || 5000;

// Database baglantisi
sequelize
  .sync()
  .then(() => {

    console.log(
      "SQLite baglandi"
    );

    app.listen(PORT, () => {

      console.log(
        `Server ${PORT} portunda calisiyor`
      );

    });

  })
  .catch((err) => {

    console.log(err);

  });