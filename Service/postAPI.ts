import { postData } from "@/type";
import api from "./axiosApi";

export const addPostData = async ({data} : {data: postData}) => {
    try{
        console.log("Đã vào: ", data)
        const res = await api.post("/api/Post/Add", data)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const findAllPost = async ({categoryId, search} : {categoryId?: number, search?: string}) => {
    try{
        const res = await api.get(`/api/Post/FindAll?name=${search}&category=${categoryId}&page=1&pageSize=20000`)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const FindAllPostByUser = async () => {
    try{
        const res = await api.get("/api/Post/FindAllPostByUser?page=1&pageSize=20000")

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const addLikes = async ({id} : {id: number}) => {
    try{
        const res = await api.post(`/api/Post/AddLike?data=${id}`)

        return res.data
    }catch(e){
        console.log(e)
    }
}

export const addComment = async ({description, post_id} : {description: string, post_id: number}) => {
    try{
        const res = await api.post("/api/Comment/AddComment", { 
            description,
            post_id
        })

        return res.data
    }catch(e){
        console.log(e)
    }
}