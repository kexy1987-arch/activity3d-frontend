import { SignInReq } from "@/lib/types";
import SignIn from "./signIn";

export default async function Page(){
    async function signIn(req: SignInReq): Promise<string | void>{
        "use server"
        const loginReq = await fetch(`${process.env.BACKEND_URL}/players/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(req)
        })
        if (loginReq.ok){
            const loginRes = await loginReq.json();
            if (loginRes.player_id) {
                const id = loginRes.player_id;
                return id;
            }
        }    
    }


    return <SignIn signIn={signIn} />
}