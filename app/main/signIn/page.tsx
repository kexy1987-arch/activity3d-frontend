import { SignInReq } from "@/lib/types";
import SignIn from "./signIn";

export default async function Page(){
    async function signIn(req: SignInReq): Promise<{player_id: string, detail: string}>{
        "use server"
        const loginReq = await fetch(`${process.env.BACKEND_URL}/players/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(req)
        })
        
        const loginRes = await loginReq.json();

        return loginRes;
    }


    return <SignIn signIn={signIn} />
}