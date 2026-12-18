import React from "react";
import {useState} from "react";

function Switch(){

    const [likes, Setlikes]=useState(0);

     return(
        < React.Fragment>
            <div>
            <h2 className="text-primary">Increase:{likes}</h2>

            <button onClick={()=>{
                Setlikes(likes+1)}} className="btn btn-outline-primary">
                Increase 

            </button>
            <button onClick={()=>{
                Setlikes(likes-1)
            }} className="btn btn-outline-danger ms-5">Decrease</button>
      </div>
        </React.Fragment>
    )
}
export default Switch;