import Link from "next/link";

export default function Home() {
  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h1>Welcome</h1>
      <p>Please sign in or sign up.</p>

      <div style={{ marginTop: 20, display: "flex", gap: 16 }}>
        <Link href="/signup" className="nav-btn btn-blue">
          Signup
        </Link>

        <Link href="/signin" className="nav-btn btn-green">
          Signin
        </Link>
      </div>
    </div>
  );
}
