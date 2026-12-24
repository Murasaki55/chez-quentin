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
                let url = ""

                if (!inputFileRef.current?.files) {
                    throw new Error('No file selected');
                }
        
                const file = inputFileRef.current.files[0];
                
                if (file){
                    const response = await fetch(
                        `/api/upload?filename=${file.name}`,
                        {
                        method: 'POST',
                        body: file,
                        },
                    );
                    const newBlob = (await response.json()) as PutBlobResult;
                    setBlob(newBlob);
                    url = newBlob.url
                } 

                
                await Cocktails(name, ingredients, url , type)

                dialogRef.current?.close()

                }}>
                    <h2>Ajouter une boisson</h2>
                    <label>Nom de la boisson</label>
                    <input type="text" className="inputModal" name="name" required/>
                    <label>Ingrédient (séparé d'une ',')</label>
                    <textarea className="inputModal" name="ingredients"/>
                    <label>Type de boisson</label>
                    <input type="text" className="inputModal" list="typesSuggestions" placeholder="Type de boisson" name="type" required></input>
                    <datalist id="typesSuggestions">
                        <option value={"cocktail"}>Cocktail</option>
                        <option value={"mocktail"}>Mocktail</option>
                        <option value={"bomb"}>Bomb</option>
                        <option value={"beer"}>Bière</option>
                    </datalist>
                    <label>image_url</label>
                    <input
                        className="inputModal"
                        name="file"
                        ref={inputFileRef}
                        type="file"
                        accept="image/jpeg, image/png, image/webp"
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
    const inputFileRef = useRef<HTMLInputElement>(null);
    const [blob, setBlob] = useState<PutBlobResult | null>(null);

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
                const type = formData.get("type") as string;
                let url = ""

                if (!inputFileRef.current?.files) {
                    throw new Error('No file selected');
                }
        
                const file = inputFileRef.current.files[0];
                
                if (file){
                    const response = await fetch(
                        `/api/upload?filename=${name}`,
                        {
                        method: 'POST',
                        body: file,
                        },
                    );
                    const newBlob = (await response.json()) as PutBlobResult;
                    setBlob(newBlob);
                    url = newBlob.url
                } 

                if (url != ""){
                   await UpdateCocktail(id, name, ingredients, url, type) 
                }
                else {
                    await UpdateCocktail(id, name, ingredients, image, type)
                }
                dialogRef.current?.close()

                }}>
                    <h2>Ajouter une boisson</h2>
                    <label>Nom de la boisson</label>
                    <input type="text" className="inputModal" name="name" defaultValue={name}/>
                    <label>Ingrédient (séparé d'une ',')</label>
                    <textarea className="inputModal" name="ingredients" defaultValue={ingredients}/>
                    <label>Type de boisson</label>
                    <input type="text" className="inputModal" list="typesSuggestions" placeholder="Type de boisson" name="type" defaultValue={type}></input>
                    <datalist id="typesSuggestions">
                        <option value={"cocktail"}>Cocktail</option>
                        <option value={"mocktail"}>Mocktail</option>
                        <option value={"bomb"}>Bomb</option>
                        <option value={"beer"}>Bière</option>
                    </datalist>
                    <label>Modifier l'image</label>
                    <input
                        className="inputModal"
                        name="file"
                        ref={inputFileRef}
                        type="file"
                        accept="image/jpeg, image/png, image/webp"
                    />
                    <div className="row modalButton">
                        <button type="submit" className="btn-success" >Modifier la boisson</button>
                        <button type="button" className="btn-warning" onClick={() => close()}>Annuler</button>
                    </div>
                </form>
            </dialog>
        </div>
    )
}
