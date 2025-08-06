import "./Home.css";
import Header from '../../Header';
import { Container, Typography, } from '@mui/material';

function Home() {
//this is main component
  return <Container maxWidth="xl" sx={{ border:"1px solid red;", backgroundColor: "#b09c68"}}>    
    <Typography variant='h4'>
      <b>User manegment </b>
    </Typography>
    <b><hr></hr></b>
    <Header/> 
    </Container>
}

export default Home;
