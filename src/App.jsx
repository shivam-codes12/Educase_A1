import "./App.css";
import { Route, Router, Routes } from "react-router-dom";
import CreateAccount from "./Pages/CreateAccount";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import MyProfile from "./Pages/MyProfile";

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/create-user" element={<CreateAccount />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/accountsetting" element={<MyProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
