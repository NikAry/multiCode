import Link from "next/link";

export default function NavBar() {
    return(
        <nav className="flex justify-evenly">
          <Link href="/" className="">
            Home
          </Link>
          <Link href="/health" className="">
            health check
          </Link>  
        </nav>
    )
}