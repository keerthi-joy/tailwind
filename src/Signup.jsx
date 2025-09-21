import React from 'react'
import { useState } from 'react';
import Navbar from './Navbar'
import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';


const Signup = () => {
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        password: ""

    })
    const [errors, setErrors] = useState({
        fullname: "",
        email: "",
        password: ""
    })
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const handlepassword = () => {
        setShowPassword((prevpassword) => !prevpassword)

    }
    const handleChange = (event) => {
        setError("")
        setSuccess("")
        setFormData((formData) => ({
            ...formData,
            [event.target.name]: event.target.value

        }))
        setErrors((errors) => ({
            ...errors,
            [event.target.name]: ""

        }))


    }
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const handleSubmit = (event) => {
        event.preventDefault()
        let newErrors= { }
        if (!formData.fullname) {
            newErrors.fullname = "please enter your full name"
        }
        if (!formData.email) {
            newErrors.email = "please enter your correct email"
        }
        if (!formData.password) {
            newErrors.password = "please enter your  correct password"
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setSuccess("your account has been created successlly")
            setFormData({
                fullname: "",
                email: "",
                password: ""
            })
        }

        // if (!formData.fullname || !formData.email || !formData.password) {
        //     setError("please fill the details")
        //     setSuccess("")
        // }
        // else {
        //     setSuccess("your account  is created succesfully")
        //     setError("")
        //     setFormData({
        //         fullname:"",
        //         email:"",
        //         password:""
        //     })

    }

    return (

        <div className="flex items-center flex-col  gap-5 ">
            <Navbar />
            <h1 className="text-2xl text-blue-600 font-bold">Join BlogVerse</h1>
            <p className="text-l text-gray-400 text-center font-semibold">Create your account and <br></br>start your Blogging journey today</p>
            <form onSubmit={handleSubmit} className="flex flex-col border-1 border-gray-200   p-2 py-5 items-center gap-5 rounded-4xl shadow-xl ">
                <div className="w-[90%] flex flex-col gap-5">
                    <p className="text-md text-gray-700 font-semibold">Full Name</p>
                    <input className="border-1 border-gray-300 w-full px-2 py-2 rounded-full focus:outline-none focus:border-blue-500" value={formData.fullname} onChange={handleChange} type="text" name="fullname" placeholder="Enter your full name" />
                    {errors.fullname && <p>{errors.fullname}</p>}
                </div>
                <div className="w-[90%] flex flex-col  gap-5">
                    <p className="text-md text-gray-700 font-semibold">Email</p>
                    <input className="border-1 border-gray-300 w-full px-2 py-2 rounded-full focus:outline-none focus:border-blue-500" value={formData.email} onChange={handleChange} type="email" name="email" placeholder="Enter your email" />
                    {errors.email && <p>{errors.email}</p>}
                </div>
                <div className="w-[90%] relative flex flex-col gap-5">
                    <p className="text-md text-gray-700 font-semibold">Password</p>

                    <input className="border-1 border-gray-300 w-full px-2 py-2 rounded-full focus:outline-none focus:border-blue-500" value={formData.password} onChange={handleChange} name="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" />
                    <div>
                        {errors.password && <p>{errors.password}</p>}
                    </div>
                    <p onClick={handlepassword}>{showPassword ? <Eye className='absolute right-3 top-12 stroke-blue-600' /> : <EyeOff className='absolute right-3 top-12' />}</p>
                </div>
                <div className="flex gap-2 border-1 border-gray-200 w-[90%] py-2 rounded-full justify-center items-center">
                    <input type="checkbox" className="h-5 w-5 " />
                    <p>I agree to the terms of services and conditions</p>
                </div>
                {error && <p className='text-red-500'>{error}</p>}
                {success && <p className='text-green-700'>{success}</p>}
                <button type="submit" className="w-[90%] bg-blue-500 rounded-full py-4 cursor-pointer">
                    Create an account
                </button>
                <div className="border-gray-100 border-1 w-[90%] mt-4"></div>
                <p className="font-semibold text-black">Already have an Account? <Link c to="/signin" lassName=" text-blue-600">Sign In here</Link></p>
                <button className="text-gray-400 font-semibold hover:bg-blue-500 cursor-pointer py-3 px-3 w-[90%] rounded-full">Back to Home</button>

            </form>

        </div>
    )
}


export default Signup