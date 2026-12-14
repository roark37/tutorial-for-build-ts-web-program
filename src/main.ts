import { greet } from "./utils";

const app = document.querySelector("#app");
if (app) {
  app.textContent = greet("TypeScript");
}
