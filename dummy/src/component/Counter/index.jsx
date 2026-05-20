// import { useState } from "react"
// import { Button } from "../Button"
// export function Counter(){
//         const[count,setCount] = useState(0);
//         function increaseBy1(){
//             setCount((prev)=>{
//                 return prev+1;
//             })
//         }
//         function increaseBy2(){
//             setCount((prev)=>{
//                 return prev+2;
//             })  
//         }
//         function increaseBy5(){
//             setCount((prev)=>{
//                 return prev+5;
//             })
//         }
//         function decreaseBy1(){
//             setCount((prev)=>{
//                 return prev>0? prev-1:0;
//             })
//         }
//         function multiplyBy2(){
//             setCount((prev)=>{
//                 return prev*2;
//             })
//         }
//         function resetVal(){
//             setCount(0)
//         }
//     return(
//         <>
//         <h1 style={{ textAlign:"center", fontSize:"45px"}}>{"Count: "}{count}</h1>
//         <Button text="Increment +1" click={increaseBy1}/>
//         <Button text="Increment +2" click={increaseBy2} />
//         <Button text="Increment +5" click={increaseBy5}/>
//         <Button text="Decrement -1" click={decreaseBy1} />
//         <Button text="Multiply  *2" click={multiplyBy2}/>
//         <Button text="Reset" click={resetVal} />
//         </>
//     )
// }