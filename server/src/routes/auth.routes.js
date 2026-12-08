import { Router } from "express";
import { loginUser, registerUser } from "../controllers/auth.controllers.js";
import { validateRequest } from "../middleware/validate.js";
import { loginValidator, registerValidator } from "../validators/auth.validators.js";


const router = Router();


/*
  POST - /api/auth/register(User can register using this api)
  @params - Express req
  @params - req.body = { name, email, phone, password }
  @response - res.status = 201 if successful
*/
router.post("/register", registerValidator, validateRequest, registerUser);




/* 
  Post - /api/auth/login (User can login using this api)
  @params - express req
  @params - req.body = { email, password } 
  @params - req.headers = accessToken 
  @response - res.status = 200 if successful
*/
router.post("/login", loginValidator, validateRequest, loginUser);


export default router;