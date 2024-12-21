'use client'
import Nav from "../components/Nav/Nav";
import Button from "../components/UI/Button/Button";
import Link from "next/link";
import styles from "./Login.module.scss"; // Create a separate module for Login styles
import app, { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Login = () => {
  const provider = new GoogleAuthProvider();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleEmailPasswordLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const user = result.user;
      const userRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        // Create a new document with user data
        await setDoc(userRef, {
          email: user.email,
          isAdmin: false,
        });
      }

      const userData = userDoc.data();
      userData?.isAdmin ? router.push("/admin") : router.push("/user");
    } catch (err) {
      setError("Failed to log in. Please check your email and password.");
    }
  };

  const handleGoogle = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        // Create a new document with user data
        await setDoc(userRef, {
          email: user.email,
          isAdmin: false,
        });
      }

      const userData = userDoc.data();
      userData?.isAdmin ? router.push("/admin") : router.push("/user");
    } catch (err) {
      setError("Failed to log in with Google.");
    }
  };

  return (
    <>
      <Nav />
      <main className={styles.main}>
        <div className={styles.overlay}>
          <div className={styles.content}>
            <h2 className={styles.header}>Log In</h2>
            <form onSubmit={handleEmailPasswordLogin} className={styles.form}>
              <div className={styles.form__control}>
                <label htmlFor="email" className={styles.form__label}>
                  Email: *
                </label>
                <input
                  type="email"
                  name="email"
                  className={styles.form__input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className={styles.form__control}>
                <label htmlFor="password" className={styles.form__label}>
                  Password: *
                </label>
                <input
                  type="password"
                  name="password"
                  className={styles.form__input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && <p className={styles.error}>{error}</p>}
              <p className={styles.paragraph}>
                Don't have an account? <Link href="/signup">Sign Up</Link>
              </p>

              <button type="submit">Log In</button>
            </form>

            <div className={styles.orDivider}>
              <hr className={styles.line} />
              <span className={styles.text}>Or</span>
              <hr className={styles.line} />
            </div>

            <button onClick={handleGoogle} className="button--reverse">
              Log in with Google
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default Login;
