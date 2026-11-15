export const instant = false
import { neon } from "@neondatabase/serverless";
import { DeleteDrinksButton } from "./formCocktails";
import { UpdateCocktails } from "./modalAdd";

import "../card.css";

export default async function Drinks() {
    
    const sql = neon(`${process.env.DATABASE_URL}`);
    const drinks = await sql`SELECT * FROM cocktails`;

    return (
        <div id="drinks">
            {drinks.map((c) => (
                <div className="card drink row" key={c.id} >
                    <h3 className="card-title">{c.name}</h3>
                    <UpdateCocktails id={c.id} name={c.name} ings={c.ingredients} type={c.type} image={c.image_url}/>
                    <DeleteDrinksButton id={c.id}/>
                </div>
            ))}
        </div>
    )
}