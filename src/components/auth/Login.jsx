import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(email,"this is email");
    console.log(password,"this is password");
    setEmail("");
    setPassword("");
  };

  

  return (
    <div>
      <div className="bg-red-200 h-screen w-screen flex justify-center items-center">
        <div className=" h-90 bg-amber-600 p-10 border-xl border-4  rounded-xl ">
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
            className="flex flex-col gap-10 items-center justify-center"
          >
            <input
                value={email}
              required
              className="border-yellow-300 border-2 px-4 py-3 rounded-3xl text-xl"
              type="email"
              placeholder="Enter Your Email"
              onChange={(e)=>{
                    setEmail(e.target.value)
              }}    
            />
            <input
            value={password}
              required
              className="border-yellow-300 border-2 px-4 py-3 rounded-3xl text-xl"
              type="password"
              placeholder="Enter Your Password"
              onChange={(e)=>{
                    setPassword(e.target.value)
              }} 
            />
            <button className=" border-2 px-3 py-2 bg-blue-700 cursor-pointer rounded-3xl text-xl">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
