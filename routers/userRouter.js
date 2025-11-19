import express from "express";
import { fetch, create ,update} from "../controller/userController.js";

const router = express.Router();

router.post("/create", create);
router.get("/userDetails", fetch);
// router.put("/updateUser/:id", update);
router.put("/updateUser",update);
export default router;
