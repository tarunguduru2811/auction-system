import { Request, Response } from "express";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import { prisma } from "../utils/prisma";



export const uploadAuctionImages = async (req:Request,res:Response) => {
    try{
        const auctionId = req.params.auctionId as string;

        const files = req.files as Express.Multer.File[]

        if(!files || files.length === 0){
            return res.status(400).json({
                message:"No files upload"
            })
        }

        const uploadedImages = []

        for(const file of files){
            const imageUrl = await uploadToCloudinary(file.buffer)

            const image = await prisma.auctionImage.create({
                data:{
                    auctionId,
                    url:imageUrl
                }
            })

            uploadedImages.push(image)
        }

        res.json({
            message:"Images uploaded successfully",
            images:uploadedImages
        })
    }catch(err:any){
        res.status(500).json({
            message:"Image upload failed",
            error:err.message
        })
    }
}