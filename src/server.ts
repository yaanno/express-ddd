import { createApp } from "./app";

/**
 * Create express app
 */
const app = createApp();

/**
 * Server port
 */
const PORT = 3000;

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
