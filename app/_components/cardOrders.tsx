export const instant = false
import { neon } from "@neondatabase/serverless";
import "../card.css";
import LiveRefresh from "./LiveRefresh";
import { DeleteOrderButton } from "./formCocktails";

export default async function Card() {
    
    const sql = neon(`${process.env.DATABASE_URL}`);
    const orders = await sql`SELECT * FROM orders od JOIN cocktails c ON(od.cocktail_id = c.id)`;

    return (
        <div>
            <ul>
            {orders.map((c) => (
                <li className="card ord row" key={c.orders_id}>
                    <h1 className="card-title">{c.guest_name}</h1>
                    <p className="itemsCard">{c.name}</p>
                    <DeleteOrderButton id={c.orders_id}/>
                </li>
            ))}
            </ul>
            <LiveRefresh lastId={Math.max(0, ...orders.map((o) => o.id))} />
        </div>
    )
}