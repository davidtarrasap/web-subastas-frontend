"use client";
import Image from "next/image";
import styles from "./page.module.css";

const login = async (user, pass) => {
  try {
    const response = await fetch(
      "https://das-p2-backend.onrender.com/api/users/login/",
      {
        method: "POST",
        body: JSON.stringify({
          username: user,
          password: pass,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    if (!response.ok) {
      return null;
    }
    const tokenData = response.json();
    console.log(response);
    localStorage.setItem("accessToken", tokenData.access);
    return tokenData;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export default function Home() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const user = data.get("user");
    const passwd = data.get("passwd");
    login(user, passwd);
    // console.log({ user, passwd });
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.form}></h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="user">Usuario</label>
          <input type="text" id="user" name="user" />
          <label htmlFor="passwd">Password</label>
          <input type="password" id="passwd" name="passwd" />
          <button type="submit">LogIn</button>
        </form>
      </main>
      <footer className={styles.footer}>
        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
