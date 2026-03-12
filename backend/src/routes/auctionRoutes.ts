import { Router } from "express";
import { createAuctionController, deleteAuctionController, getAuctionController, getAuctionsController, updateAuctionController } from "../controllers/auctionController";
import { authenticate } from "../middleware/authMiddleware";



const router = Router();

router.get("/",getAuctionsController);
router.get("/:id",getAuctionController);

router.post("/",authenticate,createAuctionController);

router.put("/:id",authenticate,updateAuctionController);

router.delete("/:id",authenticate,deleteAuctionController)


export default router;