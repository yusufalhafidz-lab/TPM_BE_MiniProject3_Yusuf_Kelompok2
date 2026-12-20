// Nyalain server
import app from "./app.js";
import { config } from "./src/config/app.config.js";

app.listen(config.port, () => {
  console.log(`Server berjalan di http://localhost:${config.port}`); // link port (klo ga salah si gitu)
});
