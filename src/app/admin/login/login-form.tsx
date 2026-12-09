"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { previewSessionKey } from "../admin-data";
import styles from "../admin.module.css";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      sessionStorage.setItem(previewSessionKey, "active");
      router.replace("/admin");
    } catch (storageError) {
      console.error("Could not start the admin preview session.", storageError);
      setError(
        "Browser storage is unavailable. Enable storage to open the preview.",
      );
    }
  }

  return (
    <main className={styles.loginPage}>
      <section className={styles.loginStory}>
        <Link
          className={styles.loginBrand}
          href="/"
          aria-label="Janaki Reference Laboratory home"
        >
          <Image
            src="/brand/jrl-logo.png"
            alt="Janaki Reference Laboratory"
            width={164}
            height={48}
            priority
          />
        </Link>
        <div className={styles.loginStoryCopy}>
          <span className={styles.eyebrow}>JRL operations</span>
          <h1>One calm place to care for the details.</h1>
          <p>
            Review requests, keep the test catalogue current, and make daily
            work easier for your team.
          </p>
        </div>
        <div className={styles.loginStoryFooter}>
          <span aria-hidden="true" />
          <p>Janaki Reference Laboratory · Janakpur, Nepal</p>
        </div>
      </section>

      <section className={styles.loginMain} aria-labelledby="admin-login-title">
        <div className={styles.loginCard}>
          <div className={styles.prototypeLabel}>Prototype access</div>
          <span className={styles.loginEyebrow}>ADMIN WORKSPACE</span>
          <h2 id="admin-login-title">Welcome back</h2>
          <p className={styles.loginDescription}>
            Sign in to preview the JRL admin experience.
          </p>

          <div className={styles.prototypeNotice} role="note">
            This is a visual prototype. These fields do not verify identity, and
            no credentials are saved.
          </div>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <label>
              Email address
              <input
                autoComplete="email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@janakireflab.com"
                required
                type="email"
                value={email}
              />
            </label>
            <label>
              Password
              <input
                autoComplete="current-password"
                name="password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter any preview password"
                required
                type="password"
                value={password}
              />
            </label>
            {error && (
              <p className={styles.loginError} role="alert">
                {error}
              </p>
            )}
            <button type="submit">Enter preview workspace</button>
          </form>

          <Link className={styles.backToSite} href="/">
            ← Back to JRL website
          </Link>
        </div>
      </section>
    </main>
  );
}
