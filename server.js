import dotenv from "dotenv";

dotenv.config({
  path:
    process.env.NODE_ENV === "development" ? ".env.development" : ".env.prod",
});

import app from "./app.js";
import connect from "./src/db/connect.js";

const PORT = process.env.PORT || 3300;
const URL = process.env.URL;




const start = async () => {                     
  try {
    await connect(URL);
    app.listen(PORT, () => {
      console.log(`Server is running at PORT ${PORT}`);
      
      
    });
  } catch (error) {
    console.log(error);
  }
};

start();
