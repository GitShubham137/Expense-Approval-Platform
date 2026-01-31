import { Router } from "express";
import express from "express"
import * as userController from "../controllers/userController.js";

const router = express.Router();

router.get("/createUser", userController.createUser)

export default router;