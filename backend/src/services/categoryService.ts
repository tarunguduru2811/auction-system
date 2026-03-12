import { prisma } from "../utils/prisma"


export const createCategory = async (name : string) => {
    const category = await prisma.category.findUnique({
        where:{
            name
        }
    })

    if(category){
        throw new Error("Category Already Exists.")
    }
    return prisma.category.create({
        data:{
            name
        }
    })
}

export const getCategories = async () => {
    return prisma.category.findMany({
        orderBy:{name:"asc"}
    })
}

export const getCategoryById = async (id:string) => {
    return prisma.category.findUnique({
        where:{id},
        include:{
            auctions:true
        }
    })
}

export const updateCategory = async (id:string,name:string) => {
    return prisma.category.update({
        where:{id},
        data:{name}
    })
}

export const deleteCategory = async (id:string) => {
    return prisma.category.delete({
        where:{id}
    })
}
