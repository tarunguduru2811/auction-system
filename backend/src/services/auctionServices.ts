import { prisma } from "../utils/prisma"



export const createAuction = async (data:any,sellerId:string) => {
    return prisma.auction.create({
        data:{
            title:data.title,
            description:data.description,
            startingPrice:data.startingPrice,
            currentPrice:data.currentPrice,
            minIncrement:data.minIncrement,
            startTime:new Date(data.startTime),
            endTime:new Date(data.endTime),
            sellerId,
            status:"PENDING",
            categoryId:data.categoryId || null,
        }
    })
}


export const getAuctions = async () => {
    return prisma.auction.findMany({
        include:{
            seller:true,
            category:true,
            images:true
        },
        orderBy:{
            createdAt:"desc"
        }
    })
}


export const getAuctionById = async (id:string) => {
    return prisma.auction.findUnique({
        where:{id},
        include:{
            seller:true,
            bids:{
                include:{user:true},
                orderBy:{createdAt:"desc"}
            },
            images:true,
            category:true
        }
    })
}


export const deleteAuction = async (auctionId:string,userId:string) => {
    const auction = await prisma.auction.findUnique({
        where:{
            id:auctionId
        }
    })

    if(auction?.sellerId !== userId){
        throw new Error("Unauthorized")
    }

    return prisma.auction.delete({
        where:{id:auctionId}
    })
}

export const updateAuction = async (auctionId:string,userId:string,data:any) => {
    const auction = await prisma.auction.findUnique({
        where:{
            id:auctionId
        },
        include:{
            bids:true
        }
    });

    if(!auction){
        throw new Error("Auction not Found")
    }

    if(auction.sellerId !== userId){
        throw new Error("Unauthorized")
    }

    if(auction.bids.length > 0){
        throw new Error("Auction cannot be updated after bidding started");
    }

    return prisma.auction.update({
            where:{id:auctionId},
            data:{
                title:data.title,
                description:data.description,
                startingPrice:data.startingPrice,
                currentPrice:data.currentPrice,
                minIncrement:data.minIncrement,
                startTime:new Date(data.startTime),
                endTime:new Date(data.endTime),
                categoryId:data.category
            }
    })
}