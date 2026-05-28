import api from "./axiosApi"

export const findAllImageByUser = async () => {
    try{
        const res = await api.get("/api/User/FindAlluploadImageUser")

        return res.data.content.data
    }catch(e){
        console.log(e)
    }
}

export const uploadImageData = async ({data}: {data: FormData}) => {
    try{
        console.log("Data Image Service: ", data)
        const res = await api.post("/api/User/uploadImageUser", data)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const uploadImageTest = async ({data}: {data: FormData}) => {
    try{
        const res = await api.post("/api/Post/addImageTestCloud", data)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const uploadImageEditPost = async ({data} : {data: FormData}) => {
    try{
        const res = await api.post("/api/Post/AddEditImage", data)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const FindAlluploadImageUser = async () => {
    try{
        const res = await api.get("/api/User/FindAlluploadImageUser")

        return res.data
    }catch(e){
        console.log(e)
    }
}