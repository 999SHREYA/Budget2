import React from "react";
import { Link } from "react-router-dom";

const Notfound = () => {
  return (
    <>
      <div className=" min-h-screen  flex justify-center items-center">

        <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">
            Not found
        </p>

        <Link to={"/"} className=" text-xl  text-blue-600 underline-none">
          Return to home
        </Link>
        </div>
      </div>
    </>
  );
};

export default Notfound;
