import api from "./axiosApi"

export const getCategory = async () => {
    try{
        const res = await api.get(`/api/Category/FindAll?page=1&pageSize=20`)

        return res.data.content.data
    }catch(e){
        console.log(e)
    }

}