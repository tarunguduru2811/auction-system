import cron from "node-cron"
import { prisma } from "../utils/prisma";


export const starAuctionScheduler = () => {
    cron.schedule("* * * * *",async ()=> {
        try{
            const now = new Date();

            //Activate Auctions
            const activated = await prisma.auction.updateMany({
                where:{
                    status:"PENDING",
                    startTime:{
                        lte:now
                    }
                },
                data:{
                    status:"ACTIVE"
                }
            })

            if(activated.count > 0) {
                console.log(`Activated ${activated.count} auctions`);
            }

            //Find auctions to End
            const auctions = await prisma.auction.findMany({
                where:{
                    status:"ACTIVE",
                    endTime:{
                        lte:now
                    }
                }
            })

            for(const auction of auctions){
                await prisma.$transaction(async (tx) => {
                    
                    const highestBid = await tx.bid.findFirst({
                        where:{id:auction.id},
                        orderBy:{amount:"desc"}
                    })

                    await tx.auction.update({
                        where:{id:auction.id},
                        data:{
                            status:"ENDED",
                            winnerId:highestBid?.userId ?? null,
                            currentPrice:highestBid?.amount ?? auction.startingPrice
                        }
                    })
                })

                console.log(`Auction ended: ${auction.id}`);
            }

            
        }catch(error){
            console.error("Auction scheduler error:",error);
        }
    })
}