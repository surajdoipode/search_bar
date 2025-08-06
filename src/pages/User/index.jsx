import Container from "@mui/material/Container";
import "./User.css";
const User = ({user}) => {
// console.log( "User Props @@@@@@@@@", name.id);
console.log("User Component Rendered", user);
  return( <Container
        maxWidth="xl"
           className="container1"
        sx={{ bgcolor: "#429bf5", width: "100%", height: "7vh" ,borderRadius:"20px" }}
      >
         <p className="data"><b>{user.firstName}</b>
     <span  className="data"><b>{user.lastName}</b></span>
     <span  className="data"><b>{user.gender}</b> </span></p> 
    
      </Container>
  );
  

}
export default User;