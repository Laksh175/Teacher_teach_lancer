import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'
import { teacherLogin } from '../../store/action/addData'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as Yup from 'yup'
import { FaUserTie, FaLock } from 'react-icons/fa'

const Login = ({ dispatch, res }) => {

  /* ================= Validation ================= */
  const validationSchema = Yup.object().shape({
    email: Yup.string().required('Email is required').email('Email is invalid'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  })

  const formOptions = { resolver: yupResolver(validationSchema) }
  const { register, handleSubmit, formState } = useForm(formOptions)
  const { errors } = formState

  /* ================= State ================= */
  const [data, setData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  /* ================= Submit ================= */
  const onSubmit = () => {
    dispatch(teacherLogin(data))
  }

  /* ================= Response ================= */
  useEffect(() => {
    const response = res?.data?.data
    if (response) {
      if (response.code === 200) {
        toast.success(response.message, { position: toast.POSITION.TOP_CENTER })
        setTimeout(() => {
          window.location = '/dashboard'
        }, 1500)
      }

      if (response.code === 401) {
        toast.error(response.message, { position: toast.POSITION.TOP_CENTER })
      }
    }
  }, [res])

  return (
    <>
      <ToastContainer />

      {/* Background */}
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617]">

        {/* Card */}
        <div className="w-full max-w-md bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] 
        rounded-2xl shadow-2xl p-8">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center mb-4">
              <FaUserTie className="text-cyan-400 text-2xl" />
            </div>

            <h1 className="text-2xl font-bold text-white">Teacher Panel</h1>
            <p className="text-gray-400 text-sm mt-1">Login to your dashboard</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-gray-300 text-sm font-medium">Email</label>
              <div className="relative mt-1">
                <FaUserTie className="absolute left-3 top-3 text-gray-500 text-sm" />
                <input
                  type="text"
                  {...register('email')}
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  placeholder="teacher@example.com"
                  autoComplete="off"
                  className={`w-full pl-10 pr-3 py-2.5 rounded-lg bg-[#0F172A] 
                  border ${errors.email ? 'border-red-500' : 'border-[#1E293B]'} 
                  text-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-300 text-sm font-medium">Password</label>
              <div className="relative mt-1">
                <FaLock className="absolute left-3 top-3 text-gray-500 text-sm" />
                <input
                  type="password"
                  {...register('password')}
                  name="password"
                  value={data.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="off"
                  className={`w-full pl-10 pr-3 py-2.5 rounded-lg bg-[#0F172A] 
                  border ${errors.password ? 'border-red-500' : 'border-[#1E293B]'} 
                  text-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500`}
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 
              hover:from-cyan-400 hover:to-blue-500 text-white font-semibold 
              py-2.5 rounded-lg transition-all duration-300 shadow-lg"
            >
              Login
            </button>

          </form>

          {/* Footer */}
          <div className="text-center mt-6 text-xs text-gray-500">
            Secure Teacher Access Panel
          </div>

        </div>
      </div>
    </>
  )
}

const mapStateToProps = (state) => ({
  res: state.teacherLogin
})

export default connect(mapStateToProps)(Login)