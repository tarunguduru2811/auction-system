import { Router } from "express";
import { createCategoryController, deleteCategoryController, getCategoriesController, getCategoryController, updateCategoryController } from "../controllers/categoryController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();


router.get("/",getCategoriesController);
router.get("/:id",getCategoryController);

router.post("/",authenticate,createCategoryController);

router.put("/:id",authenticate,updateCategoryController);

router.delete("/:id",authenticate,deleteCategoryController);

export default router;
