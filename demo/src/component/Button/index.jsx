import {Button} from "react-bootstrap";
export function CustButton(props){
    return(
        <Button variant={ props.variant? props.variant: "primary"}>props.text</Button>
    )
}