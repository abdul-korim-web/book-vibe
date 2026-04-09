import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar";
import HomeLayout from "./HomeLayout/HomeLayout";

function App() {
  return <>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomeLayout/>}/>
  </Routes>
  
  </>;
}

export default App;
