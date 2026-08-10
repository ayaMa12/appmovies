import { useState } from "react";
import { MovieCard } from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
 
export default function Movies() {
   const [input, setInput] = useState("");
  return (
    <div className="w-full min-h-screen mt-[200px] sm:mt-24 px-4 sm:px-6 lg:px-8 pb-10 flex flex-col items-center">
      {" "}
      <h1 className="dark:text-white text-4xl text-center sm:mt-[100px]  font-bold text-blue-600 h-full  w-full ">
        Movies Page{" "}
      </h1>
      <SearchBar input={input} setInput={setInput}/>
      {/* MovieCard اظهر ال input  طول مافيش  */}
      {/* MovieCard متظهرش  input  ولو في  */}
      {!input.trim() &&<MovieCard /> }
      
    </div>
  );
}
