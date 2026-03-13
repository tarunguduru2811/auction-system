import cloudinary from "../config/cloudinary";


export const uploadToCloudinary = (fileBuffer:Buffer) => {
    return new Promise<string>((resolve,reject)=>{
        const stream = cloudinary.uploader.upload_stream(
            {
                folder:"auctions"
            },
            (error,result) => {
                if(error){
                    reject(error)
                }else{
                    resolve(result!.secure_url)
                }
            }
        )

        stream.end(fileBuffer);
    })
} 
