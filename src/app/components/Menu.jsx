import Link from "next/link";

export default function Menu() {
    return (
        <nav>
            <Link href="/">Home</Link> | <Link href="/portfolio">Portfólio</Link> | <Link href="/">Mídia</Link>
        </nav>
    )
}