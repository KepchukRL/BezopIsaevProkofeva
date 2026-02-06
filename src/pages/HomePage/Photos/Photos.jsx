import styles from "./Photos.module.css";

function Photos() {

    return (
        <>
            <div className={styles.Box}>
                <p>51 фото</p>
            </div>
            <div className={styles.Photos}>
                <img className={styles.Photo} src="./img/photo5.jpg" alt="" />
                <img className={styles.Photo} src="./img/photo1.jpg" alt="" />
                <img className={styles.Photo} src="./img/photo2.jpg" alt="" />
                <img className={styles.Photo} src="./img/photo3.jpg" alt="" />
                <img className={styles.Photo} src="./img/photo4.jpg" alt="" />
            </div>
        </>
    )
}

export default Photos