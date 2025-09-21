import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans flex flex-col space-y-2 min-h-screen items-center justify-center">
      <h1 className="text-3xl">PreParcial Web</h1>
        <Link href={"/authors"} className="items-center">
          <button className="text-xl bg-blue-500">Ver lista de autores </button>
        </Link>

        <Link href={"/crear"} className="items-center">
          <button className="text-xl bg-blue-500">Crear un autor </button>
        </Link>

    </div>
  );
}
