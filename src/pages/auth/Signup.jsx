import React, { useState } from "react";
import AdminLayouts from "../../components/layouts/AuthLayouts";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
import Input from "../../components/inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import uploadImage from "../../utils/uploadImage";

const Signup = () => {
  const [profilePec, setProfilePec] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminInviteToken, setAdminInviteToken] = useState("");
  const { updateUser } = useContext(UserContext);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  //handle signup form submit
  const handleSignup = async (e) => {
    e.preventDefault();

    let profileImgUrl = "";

    if (!validateEmail(email)) {
      setErr("Please enter a valid email address");
      return;
    }
    if (!fullName) {
      setErr("Please enter full name");
      return;
    }

    if (!password) {
      setErr("Please enter the password");
    }

    setErr("");

    //signup api call
    try {
      //upload image if present
      if (profilePec) {
        const imgUploadRes = await uploadImage(profilePec);
        profileImgUrl = imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        profileImgUrl,
        adminInviteToken,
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
      <div className="lg-w[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Create Account</h3>
        <p className="text-xs text-slate-700 mt-1 mb-6">
          Join us today by entering your details below
        </p>

        <form onSubmit={handleSignup}>
          <ProfilePhotoSelector image={profilePec} setImage={setProfilePec} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label={"Full Name"}
              placeholder={"name"}
              type={"text"}
            />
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
            <Input
              label={"Admin Invite Token"}
              type="text"
              value={adminInviteToken}
              onChange={({ target }) => setAdminInviteToken(target.value)}
              placeholder="6 digit code"
            />
          </div>
          {err && <p className="text-red-500 text-xs pb-2.5">{err}</p>}
          <button type="submit" className="btn-primary">
            Signup
          </button>

          <p className="text-[13px] mb-3 text-center text-slate-800 mt-3">
            Already have an account?{" "}
            <Link className="font-medium text-primary underline" to={"/login"}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </AdminLayouts>
  );
};

export default Signup;
