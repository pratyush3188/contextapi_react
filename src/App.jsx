import React from "react";
import Login from "./component/login";
import Profile from "./component/profile";
import { UserContextProvider } from "./context/usercontext";

function App() {
  return (
    <UserContextProvider>
      <div className="text-center p-4">
        <h1 className="text-xl font-bold mb-4">
        State & Context Demo
        </h1>
        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  );
}

export default App;
