import React, { useEffect, useState } from 'react'
import axiosInstance from '../../API/axiosInstance'
import { FaBars, FaFacebookSquare, FaInstagram, FaPowerOff, FaTwitter, FaUser } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'



function Header() {
  const [toggle, setToggle] = useState(false)
  const [dp, setDp] = useState("")
  const [token, setToken] = useState("")
  const [dropdown,setDropdown]=useState(false)
  const [userId,setuserId]=useState("")

  useEffect(() => {
    if (sessionStorage.getItem("token") && sessionStorage.getItem("users")) {
      const userToken = sessionStorage.getItem("token")
      const user = JSON.parse(sessionStorage.getItem("users"))
      setDp(user.picture)
      setToken(userToken)
      setuserId(user?._id)
    }
  }, [token])

 console.log(token);
 
  

  return (
    <>
      {/* Header top part */}
      <div className='grid grid-cols-3 p-3'>
        {/* Logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://img.magnific.com/free-vector/stack-colorful-books_1308-171744.jpg?semt=ais_hybrid&w=740&q=80" alt="no image" />
          <h1 className='text-2xl ms-3 font-bold md:hidden'>Bookstore</h1>
        </div>
        {/* Title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>Bookstore</h1></div>
        {/* Login */}
        <div className='md:flex items-center justify-end hidden me-3 ms-3'> <FaInstagram className='me-2 ms-2' />
          <FaTwitter className='me-2 ms-2' />
          <FaFacebookSquare className='me-2 ms-2' />

          { !token ?
                   <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'> <FaUser className='me-1' />Login</Link>

          :

             <div>
            {/* Profile icon */}
            <button onClick={()=>setDropdown(!dropdown)} className='shadow-sm rounded hover:bg-gray-100'>
              <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} src={dp==""?"https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
            </button>

            {/* Dropdown menu */}
            
          { dropdown && 
           <div className='bg-white text-black absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/10'>
              {/* profile link */}
              <Link to={`/profile/${userId}`} className='flex items-center text-sm px-3 py-2 '><FaGear className='me-2'/>Profile</Link>
              {/* logout button */}
              <button className='flex items-center text-sm px-3 py-2 '><FaPowerOff className='me-2'/> Logout</button>
            </div>
            }
          </div>
          }  


          </div>
      </div>
      {/* Navigation part */}
      <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>
        <div className='flex justify-between items-center text-2xl md:hidden'>
          <button onClick={() => setToggle(!toggle)}><FaBars /></button>
           { !token ?
                   <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'> <FaUser className='me-1' />Login</Link>

          :

             <div>
            {/* Profile icon */}
            <button onClick={()=>setDropdown(!dropdown)} className='shadow-sm rounded hover:bg-gray-100'>
              <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} src={dp==""?"https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
            </button>

            {/* Dropdown menu */}
          { dropdown && 
           <div className='bg-white text-black absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/10'>
              {/* profile link */}
              <Link to={`/profile/${userId}`} className='flex items-center text-sm px-3 py-2 '><FaGear className='me-2'/>Profile</Link>
              {/* logout button */}
              <button className='flex items-center text-sm px-3 py-2 '><FaPowerOff className='me-2'/> Logout</button>
            </div>
            }
          </div>
          } 
        </div>
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden '}>
          <li><Link to={'/'} className='md:mx-4'>HOME</Link></li>
          <li><Link to={'/books'} className='md:mx-4'>BOOKS</Link></li>
          <li><Link to={'/contact'} className='md:mx-4'>CONTACT</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Header
