import { Request, Response } from "express";
import { createAuction, deleteAuction, getAuctionById, getAuctions, updateAuction } from "../services/auctionServices";
import { error } from "node:console";



export const createAuctionController = async(req:Request,res:Response) => {
    try{
        const sellerId = (req as any).user.userId
        const auction = await createAuction(req.body,sellerId);
        
        res.status(201).json(auction);
    }catch(error:any){
        res.status(400).json({ error: error.message });
    }
}


export const getAuctionsController = async (req:Request,res:Response) => {
    try{
        const auctions = await getAuctions();
        res.json(auctions)
    }catch(error:any){
        res.status(500).json({
            error:error.message
        })
    }
}

export const getAuctionController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const auction = await getAuctionById(id);
    res.json(auction);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAuctionController = async (req:Request,res:Response) => {
    try{
        const userId = (req as any).user.userId;
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const result = await deleteAuction(id,userId);

        res.json(result)
    }catch(error:any){
        res.status(500).json({
            error:error.message
        })
    }
}

export const updateAuctionController = async (req:Request,res:Response) => {
    try{
        const userId = (req as any).user.userId;
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const result = await updateAuction(
            id,
            userId,
            req.body
        );

        res.json(result);
        
    }catch(err:any){
        res.status(500).json({
            error:err.message
        })
    }
}