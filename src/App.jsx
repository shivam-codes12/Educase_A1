import "./App.css";
import { Route, Routes } from "react-router-dom";
import CreateAccount from "./Pages/CreateAccount";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import MyProfile from "./Pages/MyProfile";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/create-user" element={<CreateAccount />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/accountsetting" element={<MyProfile />} />
      </Routes>
    </>
  );
};

export default App;
