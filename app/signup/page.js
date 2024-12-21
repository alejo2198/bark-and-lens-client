"use client";
import { useState } from "react";
import { auth } from "../firebase/firebaseConfig"; // Ensure this imports your configured Firebase instance
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import Nav from "../components/Nav/Nav";
import Button from "../components/UI/Button/Button";
import Link from "next/link";
import styles from "./Signup.module.scss";
import { useRouter } from "next/navigation";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter()
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setSuccess("Sign-up successful! Redirecting...");
      console.log("User created:", userCredential.user);
      // Redirect or perform additional logic
    } catch (error) {
      setError(error.message);
      console.error("Sign-up error:", error);
    }
  };

  const handleGoogleSignUp = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Google sign-in successful:", result.user);
      setSuccess("Sign-up successful with Google! Redirecting...");
      // Redirect or perform additional logic
      router.push("/user")
    } catch (error) {
      setError(error.message);
      console.error("Google sign-in error:", error);
    }
  };

  return (
    <>
      <Nav />
      <main className={styles.main}>
        <div className={styles.overlay}>
          <div className={styles.content}>
            <h2 className={styles.header}>Sign Up</h2>
            <form onSubmit={handleSignUp} className={styles.form}>
              <div className={styles.form__control}>
                <label htmlFor="email" className={styles.form__label}>
                  Email: *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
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
                  id="password"
                  className={styles.form__input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className={styles.form__control}>
                <label htmlFor="passwordConfirm" className={styles.form__label}>
                  Confirm Password: *
                </label>
                <input
                  type="password"
                  name="passwordConfirm"
                  id="passwordConfirm"
                  className={styles.form__input}
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  required
                />
              </div>
              {error && <p className={styles.error}>{error}</p>}
              {success && <p className={styles.success}>{success}</p>}
              <p className={styles.paragraph}>
                Already have an account? <Link href="/login">Login</Link>
              </p>
              <button type="submit">Sign Up</button>

              <div className={styles.orDivider}>
                <hr className={styles.line} />
                <span className={styles.text}>Or</span>
                <hr className={styles.line} />
              </div>

              <button className="button--reverse" onClick={handleGoogleSignUp}>Sign Up with Google</button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default SignUp;
