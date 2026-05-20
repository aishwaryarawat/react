// import { Container,Row, Col, Card, Spinner } from "react-bootstrap";
// import {useEffect, useState} from "react";
// export const Post = ()=>{
//     const [post,setPosts] = useState([]);
//     const [loading,setLoading] = useState(false);
//     useEffect(()=>{
//         async function getPost(){
//             try{
//                 setLoading(true);
//                 const posts = await fetch("https://dummyjson.com/users");
//                 const result = await posts.json();
//                 console.log(result);
//                 setPosts(result);
//             }catch(error){
//                 console.log(error);
//             }finally{
//                 setLoading(false);
//             }
//         }
//         getPost();
//     },[])
//     return(
//         <Container fluid>
//             <Row>
//                 <Col>
//                 <h1 className="text-center">Practice Component</h1>
//                 </Col>
//             </Row>
//             {loading? <Spinner animation="border"  variant="primary"/>:null}
//             <Row>
//                 {post && post.length >0 ? (
//                     postpost.map((user)=>{
//                             <Col md={4} id={user.id}>
//                                 <Card>
//                                     <Card.Img src={user.image}/>
//                                     <Card.Body>
//                                         <Card.Title>{user.firstName}{user.lastName}</Card.Title>
//                                         <h3>{user.gender}{user.email}</h3>
//                                         <h3>{user.phone}</h3>
//                                     </Card.Body>
//                                 </Card>
//                             </Col>
//                         }))
//                     :null
//                 }
//             </Row>
//         </Container>
//     )
// }
import { Container,Row, Col, Card, Button, Spinner } from "react-bootstrap";
import {useEffect, useState} from "react";
export const Post = ()=>{
    const [post,setPost] = useState([]);
    const [loading,setLoading] = useState(false);
    useEffect(()=>{
        async function getApi(){
            try{
                setLoading(true);
                const response = await  fetch("https://dummyjson.com/users");
                const result = await response.json();
                setPost(result.users);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        }
        getApi();
    },[]);
    return(
        <Container fluid>
            <Row>
                <Col>
<h1 className="text-center">Practice Component</h1>
                </Col>
            </Row>
            <Row>
                {post && post.length > 0 ? (
                    post.map((element) => {
                        return (
                            <Col md={4} key={element.id}>
                                <Card>
                                    <Card.Img src={element.image} />
                                    <Card.Body>
                                        <p>Name: {element.firstName} {element.lastName}</p>
                                        <p>Gender: {element.gender} Email:{element.email}</p>
                                        <p>Phone Number:{element.phone}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        );
                    })
                ) : null}
            </Row>
        </Container>
    )
}