import { useEffect } from "react";
export function Button(props){
        useEffect(()=>{
            alert("Mounted")
            return()=>(
                alert("Unmounted")
            )
        },[])
    return(
        <>
        <button>{props.name}</button>
        </>
    )
}
// // export function Button(props){
// //     return(
// //         <>
// //         <button style={{
// //             padding:"10px", margin:"5px", backgroundColor:"grey", color:"white", border:"2px solid black", borderRadius:"4px", fontSize:"15px"
// //         }} onClick={props.click}>{props.text}</button>
// //         </>
// //     )
// // }