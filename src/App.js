import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [user, setUser] = useState({ name: "Fati", age: 18});
  const [show, setShow] = useState(true);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>React Debug Demo</h1>
      <button onClick={() => setShow(!show)}>Toggle Profile</button>
      {show && <Profile user={user} />}
    </div>
  );
}

export default App;
