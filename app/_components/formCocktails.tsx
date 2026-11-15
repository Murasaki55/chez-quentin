"use client"
import { DeleteCocktail } from "../_data/commande";
import { DeleteOneOrder } from "../_data/commande";

export function DeleteDrinksButton({ id }: { id: number }){
    return (
        <form action={async (formData) => {
            DeleteCocktail(id)
        
        }}>
            <button type="submit" className="btn btn-danger" >Supprimer</button>
        </form>
    )
}

export function DeleteOrderButton({ id }: { id: number }){
    return (
        <form action={async (formData) => {
            DeleteOneOrder(id)
        
        }}>
            <button type="submit" className="btn btn-danger" >Supprimer</button>
        </form>
    )
}