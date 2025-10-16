import React from "react";

function Profile({ user }) {
  return (
    <div style={{ border: "1px solid gray", padding: "1rem", marginTop: "1rem" }}>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default Profile;
