import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "sonner";
import axios from "axios";
import { chatState } from "../context/ChatProvider";

export default function RegisterScreen() {
  const navigate = useNavigate();
  const { setUser } = chatState();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [pic, setPic] = useState("");
  const [publicId, setPublicId] = useState("");

  const [picLoading, setPicLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // -------------------------------
  // Handle input change
  // -------------------------------
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // image selected — upload immediately
    if (name === "profilePic" && files[0]) {
      uploadImage(files[0]);
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -------------------------------
  // Upload image to Cloudinary on select
  // -------------------------------
  const uploadImage = async (file) => {
    if (!file) return;
    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      toast("Only JPG/PNG images allowed");
      return;
    }

    setPicLoading(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "NightOwl");
    data.append("cloud_name", "dtp8cshbr");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dtp8cshbr/image/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const uploaded = await res.json();

      setPic(uploaded.secure_url);
      setPublicId(uploaded.public_id);

      console.log("Uploaded Image URL:", uploaded.secure_url);

    } catch (err) {
      console.log(err);
      toast("Image upload failed");
    }

    setPicLoading(false);
  };

  // -------------------------------
  // Submit Registration Form
  // -------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      toast("Please fill all details");
      return;
    }

    if (!pic) {
      toast("Please upload a profile image");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const config = {
        headers: { "Content-type": "application/json" },
      };

      const { data } = await axios.post(
        "/api/user/register",
        {
         name:form.name,
         email:form.email,
         password:form.password,
         pic:pic
        },
        config
      );

      toast("Registration successful");

      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data);
      navigate("/chats");

    } catch (error) {
      console.log(error);
      toast("Registration failed");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-900 flex justify-center items-center p-4 sm:p-6">
      <Toaster position="bottom-right" />

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg w-full max-w-md text-white"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-center">Register</h2>

        {/* Name */}
        <div className="mb-3 sm:mb-4">
          <label className="block text-xs sm:text-sm mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 sm:p-2.5 rounded-lg bg-gray-700 text-sm sm:text-base"
            placeholder="Enter your name"
          />
        </div>

        {/* Email */}
        <div className="mb-3 sm:mb-4">
          <label className="block text-xs sm:text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 sm:p-2.5 rounded-lg bg-gray-700 text-sm sm:text-base"
            placeholder="Enter email"
          />
        </div>

        {/* Password */}
        <div className="mb-3 sm:mb-4">
          <label className="block text-xs sm:text-sm mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 sm:p-2.5 rounded-lg bg-gray-700 text-sm sm:text-base"
            placeholder="Enter password"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-3 sm:mb-4">
          <label className="block text-xs sm:text-sm mb-1">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 sm:p-2.5 rounded-lg bg-gray-700 text-sm sm:text-base"
            placeholder="Re-enter password"
          />
        </div>

        {/* Profile Pic */}
        <div className="mb-4 sm:mb-6">
          <label className="block text-xs sm:text-sm mb-1">Profile Picture</label>
          <input
            type="file"
            name="profilePic"
            accept="image/*"
            onChange={handleChange}
            className="w-full p-2 sm:p-2.5 rounded-lg bg-gray-700 cursor-pointer text-xs sm:text-sm"
          />

          {picLoading && <p className="text-xs mt-1 text-blue-300">Uploading image...</p>}
          {pic && (
            <img
              src={pic}
              alt="preview"
              className="rounded-lg mt-2 w-16 h-16 sm:w-20 sm:h-20 object-cover"
            />
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 sm:p-2.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
        >
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
