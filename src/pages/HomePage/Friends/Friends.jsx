import styles from "./Friends.module.css";

function Friends() {

    return (
        <>
            <div className={styles.Box}>
                <div className={styles.Inner}>
                    <div className={styles.text}>
                        <p>Друзья</p>
                    </div>
                    <div className={styles.Imgs}>
                        <img className={styles.ava} src="./img/cat1.webp" alt="" />
                        <img className={styles.ava} src="./img/cat2.avif" alt="" />
                        <img className={styles.ava} src="./img/cat3.avif" alt="" />
                        <img className={styles.ava} src="./img/cat4.webp" alt="" /> <br />
                        <img className={styles.ava} src="./img/cat5.jpg" alt="" />
                        <img className={styles.ava} src="./img/cat6.jpg" alt="" />
                        <img className={styles.ava} src="./img/cat7.jpg" alt="" />
                        <img className={styles.ava} src="./img/cat8.jpg" alt="" /> <br />
                        <img className={styles.ava} src="./img/cat9.jpg" alt="" />
                        <img className={styles.ava} src="./img/cat10.avif" alt="" />
                        <img className={styles.ava} src="./img/cat11.jpg" alt="" />
                        <img className={styles.ava} src="./img/cat12.jpg" alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Friends