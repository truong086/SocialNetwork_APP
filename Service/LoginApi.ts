import axios from "axios"
import api from "./axiosApi"
export const CONFIG_BACKEND = {
    BASE_URL: 'http://172.20.10.3:5238',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI3MTI0ZDcyZC0wMDAwLTRmY2YtYTQ5OS1lNzY2M2RlZjE0MGIiLCJJZCI6IjEiLCJzdWIiOiIxIiwiZXhwIjoxNzY2NzA0Njg3LCJpc3MiOiJNeURvbWFpbi5jb20iLCJhdWQiOiJNeURvbWFpbi5jb20ifQ.VHlWRM0rPPuiAC4Ry-pvbbBkrzUfLhWPFhX3VD4MP1g`
    }
}


export const testAPI = async () => {
    try{
        console.log("Đã vào sss")
    const res = await axios.get(CONFIG_BACKEND.BASE_URL + '/api/Category/FindAll?page=1&pageSize=20', {
        headers: {
            accept: 'application/json',
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI3MTI0ZDcyZC0wMDAwLTRmY2YtYTQ5OS1lNzY2M2RlZjE0MGIiLCJJZCI6IjEiLCJzdWIiOiIxIiwiZXhwIjoxNzY2NzA0Njg3LCJpc3MiOiJNeURvbWFpbi5jb20iLCJhdWQiOiJNeURvbWFpbi5jb20ifQ.VHlWRM0rPPuiAC4Ry-pvbbBkrzUfLhWPFhX3VD4MP1g`
        }
    })
    
    return res.data
    }catch(e){
        console.log(e)
    }
}


export const AddUser = async ({data}: {data: FormData}) => {
    try{
        const res = await api.post(CONFIG_BACKEND.BASE_URL + '/api/User/Add', data)
        return res
    }catch(e){
        console.log(e)
    }
}

export const LoginData = async ({username, password}: {username: string, password: string}) => {
    try{
        const res = await axios.post(CONFIG_BACKEND.BASE_URL +  "/api/User/Login", {
            username: username,
            password: password
        })

        return res.data
    }catch(e){
        console.log(e)
    }
}

