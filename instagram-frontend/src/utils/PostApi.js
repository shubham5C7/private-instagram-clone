import axios from "axios"

const baseURL  = 'http://localhost:5000/api/post' 

const postApi = axios.create({baseURL})
// when the request goes from application it will come first here

postApi.interceptors.request.use((config)=>{
    console.log('postapi call request',config)

    const token = localStorage.getItem('token');

    if(!token){
        console.log('please log in once again')
        return
    }

    // No header present
 if(!config.headers ) config.headers={};


 //Add token in headers
 config.headers.Authorization = `Bearer ${token}` ; 
//  console.log(config,"config after adding token")

// return configration

return config


})
export default postApi