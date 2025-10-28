import Link from "next/link";

export default function Header() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ul className="flex item-center gap-3">
        <li>
          <Link href={"/"}>Logo</Link>
        </li>
        <li>
          <Link href={"/"}>Home</Link>
        </li>

        <li>
          <Link href={"/posts"}>Posts</Link>
        </li>
      </ul>
    </div>
  );
}
