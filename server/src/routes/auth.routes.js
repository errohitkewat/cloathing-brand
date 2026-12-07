import { Router } from "express";
import { registerUser } from "../controllers/auth.controllers.js";
import { validateRequest } from "../middleware/validate.js";
import { registerValidator } from "../validators/auth.validators.js";


const router = Router();


/*
  POST - /api/auth / register(User can register using this api)
  @params - req Express req
  @params - req.body = { name, email, phone, password }
  @response - res.status = 201 if successful
*/
router.post("/register", registerValidator, validateRequest, registerUser);


export default router;