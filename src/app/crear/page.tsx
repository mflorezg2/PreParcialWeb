"use client"

import { register } from "module";
import React from "react"
import { useForm } from "react-hook-form";
import PAutor from "@/components/PAutor";
import { useRouter } from "next/navigation";

export default function Crear() {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors } } = useForm<PAutor>();

    const onSubmit = async (data: PAutor) => {
    try {
        

        const body = {
        name: data.name,
        description: data.description,
        image: data.image,
        birthDate: data.birthDate, 
        };

        const res = await fetch("http://127.0.0.1:8080/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },   
        body: JSON.stringify(body),
        });

        if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status} - ${text}`);
        }


        router.push("/authors");
    } catch (e) {
        console.error(e);
        alert("No se pudo crear el autor. Revisa consola para más detalles.");
    }
    };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <div className="flex flex-col items-center">
        <h1 className="text-xl text-black-500">Crear Usuario</h1>
            <div className="flex flex-col space-y-4 items-center border-red-500">
                <label>birthDate:</label>
                    <input
                    id="birthDate"
                    type="date"
                    {...register("birthDate",{required:true, 
                    })}
                    />
                    {errors.birthDate && errors.birthDate.type === "required" && <span className="text-red-500 text-sm">Este campo es obligatorio</span>}
                    
                <label>description:</label>
                    <input
                    id="description"
                    type="text"
                    {...register("description",{required:true})}
                    />
                    {errors.description && errors.description.type === "required" && <span className="text-red-500 text-sm">Este campo es obligatorio</span>}

                <label>image:</label>
                    <input
                    id="image"
                    type="text"
                    {...register("image",{required:true})}
                    />
                    {errors.image && errors.image.type === "required" && <span className="text-red-500 text-sm">Este campo es obligatorio</span>}

                <label>name:</label>
                    <input
                    id="name"
                    type="text"
                    {...register("name",{required:true})}
                    />
                    {errors.name && errors.name.type === "required" && <span className="text-red-500 text-sm">Este campo es obligatorio</span>}

                <button type="submit" className="bg-blue-500"> Crear Autor </button>
            </div>
    </div>
    </form>
  )
}