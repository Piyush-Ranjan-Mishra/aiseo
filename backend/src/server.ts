import app from "./app";
require("dotenv").config();

// Listen on Render-provided port
const PORT = process.env.PORT || 3000; // fallback for local dev;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
