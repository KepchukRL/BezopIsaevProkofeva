import Header from "../../components/Header/Header"
import Profile from "./profile/Profile"
import styles from "./HomePage.module.css";
import Friends from "./Friends/Friends";
import Subscribers from "./Subscribers/Subscribers";
import Photos from "./Photos/Photos";
import Stena from "./Stena/Stena";

function HomePage() {

    return (
      <>
       <Header></Header>
       <div className={styles.home}>
        <div className={styles.homeContOS}>
       <div className={styles.homeCont}>
       <Profile></Profile>
       <Friends></Friends>
       <Subscribers></Subscribers>
       </div>
       <div className={styles.homeCont2}>
       <Photos></Photos>
       <Stena></Stena>
       </div>
       </div>
       </div>
       
      </>
    )
  }
  
  export default HomePage