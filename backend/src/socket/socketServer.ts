import { Server } from "socket.io"
import { prisma } from "../utils/prisma"
import { canPlaceBid } from "../utils/socketRateLimiter"



export const setupSocket = (httpsServer:any) => {
    const io = new Server(
        httpsServer,
        {
            cors:{
                origin:"*"
            }
        }
    )

    io.on("connection",(socket)=>{
        console.log("User Connected",socket.id)

        // Join Auction Room
        socket.on("joinAuction",(auctionId:string)=>{
            socket.join(`auction_${auctionId}`)
        })

        //Place Bid
        socket.on("placeBid",async (data)=>{
            const {auctionId,userId,amount} = data;

            if(!canPlaceBid){
                return socket.emit("bidError",{
                    message:"Too many bids.Please slow down"
                })
            }
            try{

                const result = await prisma.$transaction(async (tx)=>{

                    // Lock Auction Row
                    const auctionRows = await tx.$queryRaw<any[]>`SELECT * FROM "Auction" WHERE id = ${auctionId} FOR UPDATE`;
                    
                    if(auctionRows.length === 0){
                        throw new Error("Auction Not Found")
                    }

                    const auction = auctionRows[0];
                

                    if(!auction) throw new Error("Auction Not Found")

                    if(auction.status !== "ACTIVE"){
                        throw new Error("Auction not active")
                    }

                    if(amount < auction.currentPrice + auction.minIncrement){
                        throw new Error("Bid too low")
                    }

                    const newBid = await tx.bid.create({
                        data:{
                            amount,
                            userId,
                            auctionId
                        }
                    })

                    await tx.auction.update({
                        where:{id:auctionId},
                        data:{currentPrice:amount}
                    })

                    return newBid;
                })

                io.to(`auction_${auctionId}`).emit("bidPlaced",result);

            }catch(err:any){
                socket.emit("bidError",{
                    message:err.message
                })
            }
        })

        socket.on("disconnect",()=>{
            console.log("User disconnected:",socket.id)
        })
    })

    return io;
}