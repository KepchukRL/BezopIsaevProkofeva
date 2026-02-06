import styles from "./Subscribers.module.css";

function Subscribers() {

    return (
        <>
            <div className={styles.Box}>
                <div className={styles.Inner}>
                    <div className={styles.text}>
                        <p>Подписчики</p>
                    </div>
                    <div className={styles.Subs}>
                        <div className={styles.Sub}>
                            <img className={styles.ava} src="./img/cat1.webp" alt="" />
                            <div className={styles.About}>
                                <p>**********</p>
                                <p>--------</p>
                            </div>
                        </div>
                        <div className={styles.Sub}>
                            <img className={styles.ava} src="./img/cat5.jpg" alt="" />
                            <div className={styles.About}>
                                <p>**********</p>
                                <p>--------</p>
                            </div>
                        </div>
                        <div className={styles.Sub}>
                            <img className={styles.ava} src="./img/cat10.avif" alt="" />
                            <div className={styles.About}>
                                <p>**********</p>
                                <p>--------</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Subscribers