import React from "react";
import{useNavigate} from "react-router-dom";

export default function Registration() {
  return (
    
    <div className="min-h-screen flex items-center justify-center px-4
                    bg-gradient-to-br from-slate-200 via-blue-100 to-indigo-200">

      {/* Main Card */}
      <div className="w-full max-w-lg bg-white rounded-xl shadow-xl border border-slate-300">

        {/* Header */}
        <div className="px-8 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-xl">
          <h1 className="text-2xl font-semibold text-white text-center">
            Create Account
          </h1>
          <p className="mt-1 text-sm text-blue-100 text-center">
            Please enter your details below
          </p>
        </div>
        

        {/* INPUT SECTION */}
        <div className="px-8 py-6 bg-slate-50">
          <div className="border border-slate-300 rounded-lg bg-white p-6 shadow-sm">

            <form className="space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>

              <Input label="Email Address" type="email" placeholder="john@example.com" />
              <Input label="Phone Number" type="tel" placeholder="+91 9876543210" />
              <Input label="Password" type="password" />
              <Input label="Confirm Password" type="password" />

              <button
                type="submit"
                className="w-full mt-6 py-3 rounded-md text-sm font-semibold
                           text-white bg-blue-600 hover:bg-blue-700 transition"
              >
                Register
              </button>
            </form>

          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-6 bg-slate-50 text-center rounded-b-xl">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/" className="text-blue-600 hover:underline">
              Sign in
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

const Input = ({ label, type = "text", placeholder }) => (
  <div>
    <label className="block mb-1 text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-3 py-2.5 rounded-md border border-gray-300"
    />
  </div>
);
