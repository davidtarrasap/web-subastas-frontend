"use client";
import styles from "./styles.module.css"

const UserDetails = ({ name, mail, address }) => {
    return (
        <div className={styles.userDetailsContainer}>
            <div className={styles.detailsContainer}>
                <h1>User Details</h1><br />

                <h2 className={styles.userName}>Name: {name}</h2>
                <p className={styles.userMail}>Mail: {mail}</p>
                <p className={styles.userAddress}>Address: {address}</p>
            </div>
        </div>
    )
}

export default UserDetails;