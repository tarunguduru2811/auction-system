import { Router } from "express";
import { createAuctionController, deleteAuctionController, getAuctionController, getAuctionsController, updateAuctionController } from "../controllers/auctionController";
import { authenticate } from "../middleware/authMiddleware";
import { upload } from "../middleware/upload";
import { uploadAuctionImages } from "../controllers/auctionImageController";



const router = Router();

router.get("/",getAuctionsController);
router.get("/:id",getAuctionController);

router.post("/",authenticate,createAuctionController);
router.post("/:auctionId/images",upload.array("images",5),uploadAuctionImages);

router.put("/:id",authenticate,updateAuctionController);

router.delete("/:id",authenticate,deleteAuctionController)


export default router;