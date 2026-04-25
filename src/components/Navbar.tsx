import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 bg-black sticky top-0 z-50">
      <h1 className="text-xl font-bold">PortfolioX</h1>

      <div className="space-x-6">
        <Link href="#home">Home</Link>
        <Link href="#projects">Projects</Link>
        <Link href="#contact">Contact</Link>
      </div>
    </nav>
  );
}
