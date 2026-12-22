import Link from "next/link";

export default function NotFound() {
  return <div><h1 className="mb-3 text-3xl">Page not found</h1><Link className="underline" href="/">Return home</Link></div>;
}
