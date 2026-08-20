import { useEffect } from "react";

function TrendingSongs(){
    
    useEffect(() => {
    console.log("Component mounted");
}, []);
    
    return (
        <h1>Trending song</h1>
    );
}


export default TrendingSongs;