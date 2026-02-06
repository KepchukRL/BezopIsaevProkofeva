import styles from "./Stena.module.css";


function Stena() {

    return (
        <>
            <div className={styles.BoxStena}>
                <p>Записи</p>
            </div>
            <div className={styles.contStena}>
                <div className={styles.post}>
                    <div className={styles.Pers}>
                        <img className={styles.postAva} src="./img/cat5.jpg" alt="" />
                        <div className={styles.Text}>
                            <p>*****</p>
                            <p>02 фев 2018 в 02:14 l Комментировать</p>
                        </div>
                    </div>
                    <img className={styles.postImg} src="./img/drugi1.avif" alt="" />
                </div>
                <div className={styles.post}>
                    <div className={styles.Pers}>
                        <img className={styles.postAva} src="./img/cat2.avif" alt="" />
                        <div className={styles.Text}>
                            <p>*****</p>
                            <p>12 фев 2018 в 04:14 l Комментировать</p>
                        </div>
                    </div>
                    <img className={styles.postImg} src="./img/drugi2.webp" alt="" />
                </div>
            </div>
        </>
    )
}

export default Stena