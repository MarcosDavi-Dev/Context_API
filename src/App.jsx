import { Outlet } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar />
      <h1>Context API</h1>
      <Outlet />
    </>
  );
}

export default App;
