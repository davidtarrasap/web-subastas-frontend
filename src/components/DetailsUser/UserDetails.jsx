"use client";
import styles from "./styles.module.css"

const UserDetails = ({ name, mail, address }) => {
    return (
        <div className={styles.userDetailsContainer}>
            <h1>User Details</h1>
            <div className={styles.detailsContainer}>
                <h2 className={styles.userName}>{name}</h2>
                <p className={styles.userMail}>{mail}</p>
                <p className={styles.userAddress}>{address}</p>
            </div>
        </div>
    )
}

export default UserDetails;