import apiService from "../API/apiService";

// register api called by Auth componenet when Register button clicks

export const registerApi = async(userData)=>{
    return await apiService("POST","/register",userData)
}
// login api called by Auth componenet when Login button clicks

export const loginApi = async(userData)=>{
    return await apiService("POST","/login",userData)
}

// googlelogin api called by Auth componenet when login with google button clicks

export const googleLoginApi = async(userData)=>{
    return await apiService("POST","/google-login",userData)
}

// useredit api called by edit componenet when update button clicks

export const userUpdateAPI = async(userId,userData)=>{
    return await apiService("PUT",`/user/${userId}`,userData)
}