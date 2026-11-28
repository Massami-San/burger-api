import { Router } from "express";
import ProductController from "./app/controllers/ProductController.js";
import SessionController from "./app/controllers/SessionController.js";
import UserController from "./app/controllers/UserController.js";

const routes = Router();

routes.post("/users", UserController.store);
routes.post("/session", SessionController.store);
routes.post("/products", ProductController.store);
export default routes;
