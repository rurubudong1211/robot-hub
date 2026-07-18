import Link from "next/link";
export default function NotFound() { return <main className="not-found"><span>404</span><h1>Robot not found</h1><p>The robot may have been removed or is no longer published.</p><Link className="button button-primary" href="/robots">Browse robots</Link></main>; }
