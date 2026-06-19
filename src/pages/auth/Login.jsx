import React, { useContext, useState } from "react";
import AdminLayouts from "../../components/layouts/AuthLayouts";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/inputs/Input";
import { validateEmail } from "../../utils/helper";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import { UserContext } from "../../context/UserContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const navigate = useNavigate();
  const {updateUser} = useContext(UserContext);
  //handle login form submit
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setErr("Please enter a valid email address");
      return;
    }

    if (!password) {
      setErr("Please enter the password");
    }

    setErr("");

    //login api call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });

      const { token, role } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);
        //redirect based on role
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      }
    } catch (err) {
      if (err.response && err.response.data.message) {
        setErr(err.response.data.message);
      } else {
        setErr("Somthing went wrong. Please try again");
      }
    }
  };
  
  return (
    <AdminLayouts>
      <div className="lg:w-full h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
        <p className="text-xs text-slate-700 mt-1 mb-6">
          Please enter your details to log in
        </p>

        <form onSubmit={handleLogin}>
          <Input
            label={"Email address"}
            type="email"
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            placeholder="x@example.com"
          />

          <Input
            label={"Password"}
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            placeholder="min 8 characters"
          />

          {err && <p className="text-red-500 text-xs pb-2.5">{err}</p>}
          <button type="submit" className="btn-primary">
            Login
          </button>

          <p className="text-[13px] mb-3 text-center text-slate-800 mt-3">
            Don't have an account?{" "}
            <Link className="font-medium text-primary underline" to={"/signup"}>
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </AdminLayouts>
  );
};

export default Login;
