"use client"

import { Card } from "@/lib/types";
import { useEffect, useState } from "react"
import { cards3, cards4, cards5 } from "@/lib/cards";

type C = typeof cards3[0];

type Props = {
    uploadCard: (val: Card) => Promise<{ok: boolean, message: string}>;
    getCard: (score: number) => Card[];
}

export default function CardUpload({uploadCard, getCard}: Props){
    useEffect(() => {
        async function get(){
            const card = await getCard(3);
            console.log("CARD: ", card);
        }

        get()
    }, [])




    const [card, setCard] = useState<Card>({
        score: 0,
        enabled: false,
        field1: {
            word: "",
            open: false
        },
        field2: {
            word: "",
            open: false
        },
        field3: {
            word: "",
            open: false
        },
        field4: {
            word: "",
            open: false
        },
        field5: {
            word: "",
            open: false
        },
        field6: {
            word: "",
            open: false
        },
    })

    function onChange(key: string, value: string | number | boolean){
        setCard(prev => ({
            ...prev,
            [key]: value
        }));
    }

    async function upload(card: Card){
        if(Object.values(card).some(v => !v)){
            alert("Fill all fields.");
            return;
        }

        const upload = await uploadCard(card);
        
        if(upload.ok){
            alert(upload.message);
        } else {
            alert("Upload failed")
        }
    }

    function convertAndUpload(cards: C[], score: number) {
        cards.map(card => {
            const result: Card = {
                score,
                enabled: true,
                field1: {
                    word: "",
                    open: false
                },
                field2: {
                    word: "",
                    open: false
                },
                field3: {
                    word: "",
                    open: false
                },
                field4: {
                    word: "",
                    open: false
                },
                field5: {
                    word: "",
                    open: false
                },
                field6: {
                    word: "",
                    open: false
                },
            };

            Object.entries(card).forEach(([key, value], i) => {
                if(i === 0){
                    result.field1 = {
                        word: value,
                        open: false
                    };
                } else if(i === 2){
                    result.field2 = {
                        word: value,
                        open: false
                    };
                } else if (i === 3) {
                    result.field3 = {
                        word: value,
                        open: false
                    };
                } else if (i === 4) {
                    result.field4 = {
                        word: value,
                        open: false
                    };
                } else if (i === 5) {
                    result.field5 = {
                        word: value,
                        open: false
                    };
                } else if (i === 6) {
                    result.field6 = {
                        word: value,
                        open: false
                    };
                }
                
               
            });

            upload(result);
        });
    }

    function fillDb(){
        convertAndUpload(cards4, 4);
        convertAndUpload(cards3, 3);
        convertAndUpload(cards5, 5);
    }

    

    

    return (
        <div className="w-fit mx-auto space-y-2 p-10">
            <div className="grid grid-cols-2">
                <label>Score:</label>
                <input onChange={(e) => onChange("score", Number(e.target.value))} value={String(card.score)} className="border bg-white text-black w-10" min={3} max={5} type="number"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Enabled:</label>
                <input onChange={(e) => onChange("enabled", e.target.checked)} checked={card.enabled} className="border bg-white text-black" type="checkbox"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald1</label>
                <input onChange={(e) => onChange("field1", e.target.value)} value={card.field1.word} className="border bg-white text-black" type="text" ></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald2</label>
                <input onChange={(e) => onChange("field2", e.target.value)} value={card.field2.word} className="border bg-white text-black" type="text"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald3</label>
                <input onChange={(e) => onChange("field3", e.target.value)} value={card.field3.word} className="border bg-white text-black"  type="text"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald4</label>
                <input onChange={(e) => onChange("field4", e.target.value)} value={card.field4.word} className="border bg-white text-black" type="text"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald5</label>
                <input onChange={(e) => onChange("field5", e.target.value)} value={card.field5.word} className="border bg-white text-black" type="text"></input>
            </div>
            <div className="grid grid-cols-2">
                <label>Fieald6</label>
                <input onChange={(e) => onChange("field6", e.target.value)} value={card.field6.word} className="border bg-white text-black" type="text"></input>
            </div>
            <button onClick={() => upload(card)} className="border bg-green-700 p-2 text-center" type="button">Upload Card</button>
        </div>
    )
}