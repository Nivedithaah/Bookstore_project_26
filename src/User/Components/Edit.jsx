import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaXmark } from "react-icons/fa6";
import axiosInstance from '../../API/axiosInstance';
import { ToastContainer, toast } from 'react-toastify';
import { userUpdateAPI } from '../../services/allAPI';
import { useNavigate } from 'react-router-dom';


function Edit() {

  const navigate = useNavigate()
  const [offCanvas, setOffCanvas] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "", password: "", cPassword: "", role: "", bio: "", id: ""
  })
  const [existingPicture, setExistingPicture] = useState("")

  const [preview, setPreview] = useState("")
  const [imageFileType, setImageFileType] = useState(true)
  const [passwordMatch, setPassordMatch] = useState(false)


  useEffect(() => {
    if (sessionStorage.getItem("users")) {
      const user = JSON.parse(sessionStorage.getItem("users"))
      setUserDetails({ ...userDetails, username: user.username, role: user.role, bio: user.bio, id: user._id })
      setExistingPicture(user.picture)
    }
  }, [])

  const handleFileUpload = (e) =>{
     
  }


  const checkPasswordMatch=(data)=>{
    setUserDetails({...userDetails,cPassword:data})
    userDetails.password == data ? setPassordMatch(false) : setPassordMatch(true)
  }

  const resetProfileForm= ()=>{
    const user = JSON.parse(sessionStorage.getItem("users"))
    setUserDetails({username:user.username,role:user.role,bio:user.bio,id:user._id,password:"",cPassword:"",picture:""})
    setExistingPicture(user.picture)
    setPreview("")
    setImageFileType(true)
    setPassordMatch(false)
  }

  const handleUserUpdateForm = async ()=>{
    const {username,password,cPassword,bio,id,picture} = userDetails
    if(!username || !password ||!cPassword || !bio){
      toast.info("Please fill the form completely...")
    }else if(!passwordMatch){
      const reqBody = new FormData()
      for(let key in userDetails){
        if(key!="picture"){
          reqBody.append(key,userDetails[key])
        }else{
          preview ? reqBody.append("picture",picture) : reqBody.append("picture",existingPicture)
        }
      }
      // api call
      const result = await userUpdateAPI(id,reqBody)
      console.log(result);
      if(result.status ==200){
        toast.success("User profile updated sucessfully....Please Login!!")
        setTimeout(() => {
          sessionStorage.clear()
          navigate('/login')
        }, 1500);
      }
      
    }
  }

  return (
    <div>
      {/* button */}
      <button onClick={() => setOffCanvas(true)} className='bg-black text-white font-bold p-2 flex items-center justify-center rounded hover:bg-white hover:text-black border'><FaPen className='me-2' />Edit</button>

      {/* offcanvas */}

      {offCanvas &&
        <div>
          <div className='bg-gray-500/75 inset-0 fixed w-full h-full'></div>
          <div className='bg-white h-full z-50 fixed w-90 top-0 left-0'>
            {/* Head */}
            <div className='flex justify-between bg-black text-white p-3 text-xl font-bold items-center mb-5'>
              <h1>Update User Profile</h1>
              <FaXmark onClick={() => setOffCanvas(false)} />
            </div>
            {/* Body */}
            <div className='flex justify-center items-center  my-5 flex-col'>
              <label htmlFor="userProfile">
                <input type="file" id='userProfile' hidden />
                {
                  existingPicture == "" ?
                    <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src="https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80" alt="no image" />
                    :
                    existingPicture.startsWith("https://lh3.googleusercontent.com") ?
                      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={existingPicture} alt="no image" />
                      :
                      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="no image" />
                }
                <button style={{ marginLeft: '60px', marginTop: '-25px' }} className='bg-black text-white px-2 py-2 rounded z-52 fixed'><FaPen /></button>
              </label>
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" placeholder="Username" value={userDetails.username} onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} className=' bg-gray-200 rounded p-2 w-full' />
              </div>
              {/* password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder="New Password" value={userDetails.password} className=' bg-gray-200 rounded p-2 w-full' />
              </div>
              {/* new password */}
              <div className=' mb-3 w-full px-5'>
                <input type="password" onChange={e =>checkPasswordMatch(e.target.value )} placeholder="Confirm Password" value={userDetails.cPassword} className=' bg-gray-200 rounded p-2 w-full' />
              </div>
              { passwordMatch &&
                <div className='text-xs text-yellow-500 mb-3'>Password and Confirm password must be same!</div>
              }              {/* bio */}
              <div className=' mb-3 w-full px-5'>
                <input type="text" value={userDetails.bio} onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })} placeholder="Bio" className=' bg-gray-200 rounded p-2 w-full' />
              </div>
              {/* reset & update button */}
              <div className='flex  justify-end w-full pe-6'>
                <button onClick={resetProfileForm} className='bg-yellow-600 text-white px-5 py-1 font-bold rounded '>Reset</button>
                <button onClick={handleUserUpdateForm} className='bg-green-600 text-white px-5 py-1 font-bold rounded ms-3'>Update</button>
              </div>
            </div>
          </div>
        </div>
        }

  <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Edit
