"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { previewSessionKey } from "../admin-data";
import styles from "../admin.module.css";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        setError("Invalid username or password.");
        return;
      }
      sessionStorage.setItem(previewSessionKey, "active");
      router.replace("/admin");
    } catch (loginError) {
      console.error("Could not start the admin session.", loginError);
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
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
            src="/brand/jrl-mark.png"
            alt="Janaki Reference Laboratory"
            width={512}
            height={512}
            priority
          />
          <span>Janaki Reference Laboratory</span>
        </Link>
        <div className={styles.loginStoryCopy}>
          <span className={styles.eyebrow}>JRL ADMINISTRATION</span>
          <h1>Laboratory operations, clearly managed.</h1>
          <p>
            A secure workspace for managing patient requests, diagnostic
            services, and the JRL website catalogue.
          </p>
          <div className={styles.loginTrust}>
            <span>Patient requests</span>
            <span>Service catalogue</span>
            <span>Website content</span>
          </div>
        </div>
        <div className={styles.loginStoryFooter}>
          <span aria-hidden="true" />
          <p>Janaki Reference Laboratory · Janakpur, Nepal</p>
        </div>
      </section>

      <section className={styles.loginMain} aria-labelledby="admin-login-title">
        <div className={styles.loginCard}>
          <div className={styles.loginCardHeader}>
            <span className={styles.loginSecureIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 10V8a5 5 0 0 1 10 0v2M6 10h12v10H6z" />
              </svg>
            </span>
            <span>Secure administration</span>
          </div>
          <span className={styles.loginEyebrow}>ADMIN PORTAL</span>
          <h2 id="admin-login-title">Sign in to JRL</h2>
          <p className={styles.loginDescription}>
            Use your administrator credentials to continue.
          </p>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <label>
              Username
              <input
                autoComplete="username"
                name="username"
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter admin username"
                required
                type="text"
                value={username}
              />
            </label>
            <label>
              Password
              <span className={styles.passwordField}>
                <input
                  autoComplete="current-password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter admin password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                    {showPassword && <path d="m4 4 16 16" />}
                  </svg>
                </button>
              </span>
            </label>
            {error && (
              <p className={styles.loginError} role="alert">
                {error}
              </p>
            )}
            <button disabled={submitting} type="submit">
              {submitting ? "Signing in…" : "Sign in securely"}
            </button>
          </form>

          <div className={styles.loginCardFooter}>
            <span>Authorized personnel only</span>
            <Link className={styles.backToSite} href="/">
              Return to website
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
