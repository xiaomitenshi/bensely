import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./login/actions";

export default function Home() {
  return (
    <Suspense>
      <User />
    </Suspense>
  );
}

async function User() {
  // Supabase checks token expiry with Date.now(), so render at request time.
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/login");

  return (
    <div className="m-auto flex flex-col items-center gap-2">
      <p>Signed in as {data.claims.email}</p>
      <form action={signOut}>
        <button className="border p-2">Sign out</button>
      </form>
    </div>
  );
}
