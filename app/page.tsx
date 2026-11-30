
"use client";

import { useState  } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import dynamic from "next/dynamic";
import InputUser from "./components/ui/InputUser"
import axios from "axios";

import MyButton from "./components/ui/Button";

const ForgotPassword = dynamic(() => import("./components/ui/ForgotPassword"),
  {
    loading: () => <p>Loading...</p>,
  }
); 


const response = await axios.get(
  "https://jsonplaceholder.typicode.com/posts/1"
);

console.log(response.data);

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const[formdata ,setformdata]=useState({name : "", password:"", email:"" ,});
  const handleChange= (e: { target: { name: any; value: any; }; }) =>{const{name,value}=e.target; 
    setformdata({...formdata,[name]:value,});};
    const handleSubmit= (e: { preventDefault: () => void; })=>{e.preventDefault();
      console.log("Form Data :" , formdata);
      alert("form submittted successfully");
    };


     const handleClick = () => {
    alert("Button clicked!");
  }; 


  return (
    <main className="min-h-screen bg-[#eef1f6] flex items-center justify-center p-5 sm:p-8">

      <div className="w-full max-w-[900px] min-h-[400px] bg-white rounded-[20px] overflow-hidden shadow-[0_20px_55px_rgba(20,25,50,0.10)] grid grid-cols-1 md:grid-cols-[42%_58%]">

        
        <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-[#352955] to-[#211b3b] text-white min-h-[300px] md:min-h-full">


          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
              backgroundSize: "31px 31px",
            }}
          />

          <div className="relative flex flex-col items-center">

            <div className="bg-white rounded-[15px] px-6 py-4">
              <Image
                src="/images/bitnora-pos.svg"
                alt="Bitnora logo"
                width={120}
                height={20}
              />
            </div>

            <p className="mt-7 text-[17px] font-normal text-[#d8d6e8]">
              point of sale platform
              
            </p>

          </div>
        </div>

        
        <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-12 md:px-10 lg:px-16">

          <div className="w-full max-w-[440px]">

            {showForgotPassword ? (

              <ForgotPassword />

            ) : (

              <>
                <h1 className="text-[34px] font-bold tracking-tight text-[#101d3a]">
                  Welcome back
                </h1>

                <p className="mt-3 text-[16px] leading-7 text-[#65748b]">
                  Sign in to your account to continue to your dashboard.
                </p>

                <form className="mt-11 ">
                  
               
            
         <div className="mb-5 text-gray-400 block text-[12px] font-semibold text-[12px] placeholder:text-[#c6cfdd] focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/10">
  
          <InputUser 
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter email adsress "
            value={formdata.email}
            onChange={handleChange}
            required={true}
          
          /></div>

          <div className="mb-1 text-gray-400 block text-[12px] font-semibold text-[#101d3a] placeholder:text-[#c6cfdd] focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/10
          
           relative">
  
  
 
          <InputUser 
            label="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password "
            value={formdata.password}
            onChange={handleChange}
            required={true}

            inputRightElement={
                  
                          <button
                              type="button"
                               onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b9ab0]"
                                >
                                 {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                              </button> }

                  

            
          rightElement={
            <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-[12px] font-bold text-[#e49b00]  "
                    >
                      Forgot password?
                    </button>
                    
                    }
                    
                   /> 
      </div>
              <div className=" flex  place-item-center gap-2">
      
                  <MyButton label="Sign In" onClick={handleClick}   
                   className="mt-[30px] h-[45px] w-full rounded-[11px] bg-gradient-to-r from-[#0c998c] to-[#087c73] text-[16px] font-bold text-white shadow-sm transition hover:brightness-95 active:scale-[0.99] text-center"
                  ></MyButton>  
      
      
              </div>
                     </form>

                <p className="mt-5 text-center text-[12px] leading-6 text-[#64748b]">
                  By signing in, you agree to Bitnora's acceptable use policies.
                </p>

              </>

            )}

          </div>
        </div>

      </div>
    </main>
  );
}
