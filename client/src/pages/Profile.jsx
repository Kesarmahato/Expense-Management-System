import { useState } from "react";
import Navbar from "../components/Navbar";

function Profile() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");

  const handleUpdate = (e) => {

    e.preventDefault();

    const updatedUser = {
      ...user,
      name,
      email
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile Updated Successfully");

  };

  return (
    <>
      <Navbar />

      <div className="container mt-5" style={{ maxWidth: "600px" }}>

        <h2>My Profile</h2>

        <hr />

        <form onSubmit={handleUpdate}>

          <div className="mb-3">

            <label>Name</label>

            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </div>

          <div className="mb-3">

            <label>Email</label>

            <input
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <div className="mb-3">

            <label>New Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <button className="btn btn-primary">
            Update Profile
          </button>

        </form>

      </div>
    </>
  );

}

export default Profile;