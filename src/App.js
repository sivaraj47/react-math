import React from "react";
import "./style.css";


function Add(){
  let a = 10;
  let b = 30;

 return (
 <>
 <h3>Additon:{a+b}</h3>
 <h3>Multiplication:{a*b}</h3>
 <h3>Division:{a/b}</h3>
 <h3>modulus:{a%b}</h3>
 <h3>Square:{a * a}</h3>
 <h3>Cube:{a * a * a}</h3>
 <h3> avg: {(a / b)/2}</h3>

 </>
  );
 
}

export default function App() {

  return (
    <div>
      <h1>MATH OPERATION</h1>
      <h3><Add/></h3>
    </div>
  );
}
