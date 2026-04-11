import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar";
import HomeLayout from "./HomeLayout/HomeLayout";
import Footer from "./Components/Footer";
import SingleBook from './Components/SingleBook';
import ReadBooks from "./Components/ReadBooks";
import ListedBooks from "./Components/ListedBooks";

function App() {
  return <>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomeLayout/>}/>
    <Route path="/book/:id" element={<SingleBook/>}/>
    <Route path="/listedbooks" element={<ListedBooks/>}/>
  </Routes>
  <Footer/>
  
  </>;
}

export default App;
