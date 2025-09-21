"use client"
import React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";
import PAutor from "@/components/PAutor";
import { useRouter } from "next/navigation";

export default function Autor() {

    const router = useRouter()
    const [autors, Setautors] = useState<PAutor[]>([]);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        async function getData() {
            const url = "http://127.0.0.1:8080/api/authors";
            const response = await fetch(url);
            const data = await response.json();
            Setautors(data);
        } getData()
     }, []);

    async function handleDelete(id: string) {
    const ok = window.confirm("¿Seguro que deseas eliminar este autor?");
    if (!ok) return;

    try {
      setDeletingId(id);
      const res = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status} - ${text}`);
      }
      Setautors(prev => prev.filter(a => a.id !== id));
    } catch (e) {
      console.error(e);
      alert("No se pudo eliminar el autor.");
    } finally {
      setDeletingId(null);
    }
  }

    return(
        <div className="continer flex flex-col items-center justfy-center">
            <section>
                <h1 className="text-xl items-center justify-center">Lista de autores</h1>
                    <div className="grid grid-cols-4 space-x-5 space-y-5">
                        {autors.map(autor=>(
                            <div key={autor.id}>
                                <div className="flex flex-col">
                                    <Image src={autor.image} alt={autor.id} width={100} height={100} unoptimized />
                                    <p>Nombre {autor.name}</p>
                                    <p>Cumpleaños {autor.birthDate}</p>
                                    <p>Descripción: {autor.description}</p>
                                    <div className="flex flex-row space-x-8">
                                    <button className= "bg-gray-500" type="button" onClick={() => handleDelete(autor.id)}> 
                                        Eliminar
                                    </button>
                                    <button className= "bg-gray-500" type="button" onClick={() => router.push(`/authors/${autor.id}`)}> 
                                        Editar
                                    </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </section>
        </div>
    )
}