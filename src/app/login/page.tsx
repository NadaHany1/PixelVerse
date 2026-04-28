import React from "react";

const LoginPage = () => {
  return (
    <div
      className="relative min-h-screen flex justify-center items-center"
      style={{ backgroundImage: "url('/images/bg.jfif')" }}
    >
      {/* <!-- blurred background overlay --> */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/bg.jfif')",
          filter: "blur(3px)",
        }}
      ></div>
      {/* <!-- overlay --> */}
      <div className="absolute inset-0 bg-black/50"></div>
      {/* <div className="absolute w-100 aspect-square rounded-full bg-purple-500/20 blur-3xl top-5 left-5"></div> */}
      <div className=" w-4/5 lg:w-1/2 flex flex-row h-fit bg-black/60 backdrop-blur-md z-10">
        {/* <div className="flex-1 hidden lg:flex lg:flex-row gap-7 z-5">
          <div className="flex-1 relative top-10">
            <Image
              src="/images/batman.jfif"
              alt="logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 relative bottom-10">
            <Image
              src="/images/joker.jfif"
              alt="logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 relative top-10">
            <Image
              src="/images/superman.jfif"
              alt="logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 relative bottom-10">
            <Image
              src="/images/spiderman.jfif"
              alt="logo"
              fill
              className="object-cover"
            />
          </div>
        </div> */}
        <div className="flex-1 rounded-2xl px-6 lg:px-10 py-8 m-auto flex flex-col gap-5 text-white text-sm z-5 ">
          <h1 className="text-2xl lg:text-4xl mb-10 font-bold text-center w-full gradient-text">
            PixelVerse
          </h1>
          <p className="text-xl lg:text-3xl font-bold">Login</p>
          <form className="flex flex-col gap-5">
            {/* Email */}
            <div className="flex flex-col">
              <label className="text-[#bbb] font-semibold text-md lg:text-lg">
                Username
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-1 text-md lg:text-lg bg-transparent border-b border-b-[#888] focus:outline-none focus:border-b-[#7D00FF] transparent-input"
              />
            </div>

            {/* password */}
            <div className="flex flex-col">
              <label className="text-[#bbb] font-semibold text-md lg:text-lg">
                Password
              </label>
              <input
                type="password"
                required
                className="w-full px-4 py-1 text-md lg:text-lg bg-transparent border-b border-b-[#888] focus:outline-none focus:border-b-[#7D00FF] transparent-input"
              />
            </div>

            {/* <!-- Button --> */}
            <button
              type="submit"
              className="w-[40%] m-auto px-4 py-3 mt-2 text-md lg:text-lg rounded-md gradient-border cursor-pointer"
            >
              Login
            </button>

            
              <p className="text-center text-md lg:text-lg">
                Don&apos;t have an account?{" "}
                <a href="/signup" className="gradient-text">
                  Register Now
                </a>
              </p>
            
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
