const express = require("express");
const cors = require("cors");
const path = require("path");
const issuesRouter = require("./routes/issues");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/issues", issuesRouter);

// Serve React build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../../client/build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../../client/build/index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`SwarmRadar API running on port ${PORT}`);
});
