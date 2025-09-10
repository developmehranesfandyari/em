import React, { useState } from 'react';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import axios from "axios";
import Cookies from "js-cookie"
import { useContext } from 'react';
import UserContext from '../Context/UserContext';
export default function LoginPage() {
  const { setUserData , url } = useContext(UserContext);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    axios.post(url+"/api/auth/login",
      {
        "email": formData.username,
        "password": formData.password,
      },{
        headers: {
              "Content-Type": "application/json",
            }
      }
    ).then(res => {
        console.log(res);
        Cookies.set("token", res.data.token)
        axios.get(url+"/api/auth/me",
          {
            headers: {
              'Authorization': `Bearer ${res.data.token}`
            }
          }
        ).then(resp => {
          console.log(resp);
          setIsLoading(false);
          setUserData(resp.data)
        }).catch(e => {
          console.log(e);
          setIsLoading(false);
        })
      }).catch(e => {
        console.log(e);
        setIsLoading(false);

      })
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-4">
      <style jsx="true">{`
        @keyframes moveAcrossScreen {
          0% {
            top: -100px;
            left: -100px;
          }
          25% {
            top: 20%;
            left: 80%;
          }
          50% {
            top: 80%;
            left: 70%;
          }
          75% {
            top: 30%;
            left: 10%;
          }
          100% {
            top: -100px;
            left: -100px;
          }
        }
        
        @keyframes moveVertical {
          0% {
            top: -50px;
            left: 30%;
          }
          50% {
            top: calc(100% - 50px);
            left: 70%;
          }
          100% {
            top: -50px;
            left: 30%;
          }
        }
        
        @keyframes moveDiagonal {
          0% {
            top: -50px;
            left: 100%;
          }
          25% {
            top: 25%;
            left: 75%;
          }
          50% {
            top: 75%;
            left: 25%;
          }
          75% {
            top: 50%;
            left: 50%;
          }
          100% {
            top: -50px;
            left: 100%;
          }
        }
      `}</style>
      {/* پس‌زمینه انیمیشن */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-40 h-40 bg-green-600/25 rounded-full blur-xl"
          style={{
            animation: 'moveDiagonal 10s ease-in-out infinite',
            animationDelay: '1s'
          }}
        ></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-bounce" style={{ animationDelay: '10s' }}></div>
        <div
          className="absolute w-60 h-60 bg-red-400/20 rounded-full blur-2xl"
          style={{
            animation: 'moveVertical 10s ease-in-out infinite',
            animationDelay: '1s'
          }}
        ></div>
      </div>

      {/* کارت لاگین */}
      <div className="relative w-full max-w-md">
        {/* شکل پس‌زمینه شیشه‌ای */}
        <div className="absolute inset-0 bg-gray-800/40 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-600/30"></div>

        <div className="relative p-8 space-y-6">
          {/* هدر */}
          <div className="text-center space-y-2">
            <div className="w-20 h-20 bg-gray-700/40 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm border border-gray-500/30">
              <User className="w-10 h-10 text-gray-200" />
            </div>
            <h1 className="text-3xl font-bold text-gray-100">خوش آمدید</h1>
            <p className="text-gray-300">وارد حساب کاربری خود شوید</p>
          </div>

          {/* فرم */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* فیلد نام کاربری */}
            <div className="space-y-2">

              <div className="relative">

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-12 py-4 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent backdrop-blur-sm transition-all duration-300"
                  placeholder="نام کاربری خود را وارد کنید"
                  required
                />
                <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* فیلد رمز عبور */}
            <div className="space-y-2">

              <div className="relative">

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-12 py-4 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent backdrop-blur-sm transition-all duration-300"
                  placeholder="رمز عبور خود را وارد کنید"
                  required
                />
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>


            {/* دکمه ورود */}
            <button
              type="submit"
              disabled={isLoading}
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>در حال ورود...</span>
                </div>
              ) : (
                'ورود'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}