import { useState } from "react";

function NameList(){
    const names = ["Bhavya", "Jeel", "Rahul"];

    return (
        <div>
            <ul>
            {names.map((na , index) => (
                <li key={index}>
                    {na}
                </li>
            ))}
        </ul>
        </div>
        
    );
}

export default NameList;