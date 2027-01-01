import { app } from "./app.js";
import { env } from "./config/env.js";
import { Constant } from "./constant/constant.js";

app.listen(env.port, () => {
  console.log(`${Constant.PROJECT_NAME} ${Constant.APP_NAME} Service running on: http://localhost:${env.port}`);
});
