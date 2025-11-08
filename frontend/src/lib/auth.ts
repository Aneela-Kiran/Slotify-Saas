import axios from "axios";


const API= axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
    headers:{
        'content-type': 'application/json '
    }
});


API.interceptors.request.use((config)=>{
    if(typeof window !== 'undefined'){
        const token = localStorage.getItem('token');   
        if(token && config.headers){
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
    });   


//Signup post 

export const Signup_User = async(userData:{
    fullName: string;
    email: string;
    password:string
})=>{

    const res = await API.post('/auth/register', userData);
    return res.data;
}


//Login User post api

export const Login_User = async(userData:{
    email:string,
    password:string
})=>{

const res = await API.post('/auth/login', userData);
return res.data;

}


export default API;