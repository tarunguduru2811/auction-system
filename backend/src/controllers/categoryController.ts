import { Request, Response } from "express"
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from "../services/categoryService";



export const createCategoryController = async (req:Request,res:Response) => {
    try{
        const {name} = req.body;

        const category = await createCategory(name);

        res.status(201).json(category);
    }catch(err:any){
        res.status(400).json({message:err.message})
    }
}

export const getCategoriesController = async (req:Request,res:Response) => {
    try{
        const categories = await getCategories();

        res.json(categories);
    }catch(err:any){
        res.status(500).json({
            message:err.message
        })
    }
}

export const getCategoryController = async (req:Request,res:Response) => {
    try{
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

        const category = await getCategoryById(id);

        res.json(category);
    }catch(err:any){
        res.status(500).json({
            message:err.message
        })
    }
    
}

export const updateCategoryController = async(req:Request,res:Response) => {
    try{
        const {name} = req.body;
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const category = await updateCategory(id,name);

        res.json(category);
    }catch(err:any){
        res.status(500).json({
            message:err.message
        })
    }
}

export const deleteCategoryController = async(req:Request,res:Response) => {
    try{
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

        await deleteCategory(id);

        res.json({
            message:"Category Deleted Successfully!!"
        })
    }catch(err:any){
        res.status(500).json({
            message:err.message
        })
    }
}