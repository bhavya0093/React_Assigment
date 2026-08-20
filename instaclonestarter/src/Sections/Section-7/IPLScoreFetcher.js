import { useEffect,useState } from "react";

function IPLScoreFetch(){
    const[head , sethead] = useState("");

   useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        sethead(data[0].title);
      });
  }, []);
return (
    <div>
        <h1>Current match Head</h1>
        <p>{head}</p>
    </div>
);
}

export default IPLScoreFetch;