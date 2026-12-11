import { Router } from "express";
import { getMe, loginUser, logoutUser, refreshTokens, registerUser } from "../controllers/auth.controllers.js";
import { validateRequest } from "../middleware/validate.js";
import { loginValidator, registerValidator } from "../validators/auth.validators.js";
import { authenticateUser } from "../middleware/authenticateUser.js";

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





/* 
  Get - /api/auth/refresh (User can refresh the tokens)
  @response - res.status = 200 if successful 
*/
router.post("/refresh", refreshTokens);



/* 
  GET - /api/auth/me
*/
router.get("/me", authenticateUser, getMe);



/* 
  GET - /api/auth/logout
*/
// router.get("/logout", authenticateUser, logoutUser);



export default router;


