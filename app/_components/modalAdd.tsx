"use client"
import { Cocktails } from "../_data/commande";
import { UpdateCocktail } from "../_data/commande";
import { Refresh } from "../_data/commande";
import { useState,useRef } from "react";
import type { PutBlobResult } from '@vercel/blob';

export function CreateCocktails() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputFileRef = useRef<HTMLInputElement>(null);
    const [blob, setBlob] = useState<PutBlobResult | null>(null);

    return (
        <div>
            <button className="btn-primary" onClick={() => dialogRef.current?.showModal()}>Ajouter une boisson</button>
            <dialog ref={dialogRef}>
                <form className="column" action={async (formData) => {
                const name= formData.get("name") as string;
                const ingredients= formData.get("ingredients") as string;
                const type = formData.get("type") as string;
                if (!inputFileRef.current?.files) {
                    throw new Error('No file selected');
                }
        
                const file = inputFileRef.current.files[0];
        
                const response = await fetch(
                    `/api/upload?filename=${file.name}`,
                    {
                    method: 'POST',
                    body: file,
                    },
                );
                const newBlob = (await response.json()) as PutBlobResult;
                setBlob(newBlob);

                console.log(newBlob.url)
                
                await Cocktails(name, ingredients, newBlob.url , type)

                dialogRef.current?.close()

                }}>
                    <h2>Ajouter une boisson</h2>
                    <label>Nom de la boisson</label>
                    <input type="text" className="input" name="name"/>
                    <label>Ingrédient (séparé d'une ',')</label>
                    <textarea className="input" name="ingredients"/>
                    <label>Type de boisson</label>
                    <input type="text" className="input" list="typesSuggestions" placeholder="Type de boisson" name="type"></input>
                    <datalist id="typesSuggestions">
                        <option value={"cocktail"}>Cocktail</option>
                        <option value={"mocktail"}>Mocktail</option>
                        <option value={"bomb"}>Bomb</option>
                        <option value={"beer"}>Bière</option>
                    </datalist>
                    <label>image_url</label>
                    <input
                        name="file"
                        ref={inputFileRef}
                        type="file"
                        accept="image/jpeg, image/png, image/webp"
                        required
                    />
                    <div className="row modalButton">
                        <button type="submit" className="btn-success" >Ajouter la boisson</button>
                        <button type="button" className="btn-warning" onClick={() => dialogRef.current?.close()}>Annuler</button>
                    </div>
                </form>
            </dialog>
        </div>
    )
}

export function UpdateCocktails({ id, name, ings, type, image }: { id: number; name : string; ings : Array<string>; type : string; image : string}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    var ingredients = ings[0]
    for (let i = 1; i< ings.length; i++){
        ingredients += ", " + ings[i]
    }

    function close()
    {
        dialogRef.current?.close()
        Refresh()
        return
    }

    return (
        <div>
            <button className="btn-warning" onClick={() => dialogRef.current?.showModal()}>Modifier</button>
            <dialog ref={dialogRef}>
                <form className="column" action={async (formData) => {
                const name= formData.get("name") as string;
                const ingredients= formData.get("ingredients") as string;
                const image= formData.get("image") as string;
                const type = formData.get("type") as string;
                
                await UpdateCocktail(id, name, ingredients, image, type)
                dialogRef.current?.close()

                }}>
                    <h2>Ajouter une boisson</h2>
                    <label>Nom de la boisson</label>
                    <input type="text" className="input" name="name" defaultValue={name}/>
                    <label>Ingrédient (séparé d'une ',')</label>
                    <textarea className="input" name="ingredients" defaultValue={ingredients}/>
                    <label>Type de boisson</label>
                    <input type="text" className="input" list="typesSuggestions" placeholder="Type de boisson" name="type" defaultValue={type}></input>
                    <datalist id="typesSuggestions">
                        <option value={"cocktail"}>Cocktail</option>
                        <option value={"mocktail"}>Mocktail</option>
                        <option value={"bomb"}>Bomb</option>
                        <option value={"beer"}>Bière</option>
                    </datalist>
                    <label>image_url</label>
                    <input type="text" className="input" name="image" defaultValue={image}/>
                    <div className="row modalButton">
                        <button type="submit" className="btn-success" >Modifier la boisson</button>
                        <button type="button" className="btn-warning" onClick={() => close()}>Annuler</button>
                    </div>
                </form>
            </dialog>
        </div>
    )
}
