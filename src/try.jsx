import axios from "axios";
import { useState } from "react";

export default function Try() {
  const API_KEY = import.meta.env.VITE_API_KEY;
  const [Data, Setdata] = useState([]);
  async function featchData(type) {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}`,
      );

      console.log("response", response.data.results);
      Setdata(response.data.results);
       
    } catch (error) {
      console.log("error", error);
    } finally {
      console.log("fallfild");
    }
  }
  let Data2 = Data?.map((D) =>(
    <ul key={D.id}>
      <li> {D.title}</li>
    </ul>)
  );
  return (
    <>
      <button
        className=" bg-orange-700 p-2 rounded-sm"
        onClick={() => featchData("popular")}
      >
        FeatchData
      </button>
      <h1 className="text-red-700">{Data2}</h1>
    </>
  );
}
