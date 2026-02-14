import app from "./app";
import { connectDB } from "./config/db";
import { ENV } from "./config/env";

connectDB();

app.listen(ENV.PORT, () => {
  console.log(`Server is running on port ${ENV.PORT}`);
});
