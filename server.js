const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(cors({ origin: "https://your-frontend.github.io" }));


// Routes
app.use("/auth", require("./routes/auth"));
app.use("/users", require("./routes/users"));

app.get("/", (req, res) => res.send("Backend is running"));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
