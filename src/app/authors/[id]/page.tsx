"use client"


import { useForm } from "react-hook-form";
import PAutor from "@/components/PAutor";
import {useParams, useRouter} from "next/navigation";
import { useEffect, useState } from "react";

export default function EditarAutor() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter()
    const { register, handleSubmit, reset, formState: { errors } } = useForm<PAutor>();

    useEffect(() => {
    if (!id) return;                                          
    (async function getDataAutor() {
      try {
        const url = `http://127.0.0.1:8080/api/authors/${id}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
        const autor: PAutor = await response.json();

        reset({
          ...autor,
        });
      } catch (e) {
        console.error(e);
        alert("No se pudo cargar el autor");
      }
    })();
  }, [id, reset]); 

    

    const onSubmit = async (data: PAutor) => {
    try {
        const body = {
        name: data.name,
        description: data.description,
        image: data.image,
        birthDate: data.birthDate, 
        };

        const res = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
        method: "PUT",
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

                <button type="submit" className="bg-blue-500"> Editar autor </button>
            </div>
    </div>
    </form>
  )
}