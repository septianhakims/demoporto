import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notfound" id="main">
      <h1>404</h1>
      <p>This page doesn&apos;t exist.</p>
      <Link href="/" className="contact__mail">
        Back home
      </Link>
    </main>
  );
}
