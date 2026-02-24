"use client"
import Login from "../_components/Login/page";
import RegisterPage from "../_components/Register/page";
import { useState } from "react";
const AppPage = () =>{
    const [currentPage, setCurrentPage] = useState(true);
    return (
        <>
        <div className="flex justify-center items-center flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 ">
            {currentPage ? <Login  /> : <RegisterPage />}
            
        
          <div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">{currentPage ? "Don't have an account?" : ""}</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setCurrentPage(!currentPage)}
                className="w-full flex justify-center px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
               { currentPage ? "Create new account" : "Already have an account?"}
              </button>
            </div>
          </div>
                  </div> 
        </>
    );
}


export default AppPage;