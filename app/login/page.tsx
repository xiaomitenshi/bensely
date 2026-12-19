"use client";

import { useActionState } from "react";
import { authenticate } from "./actions";

export default function LoginPage() {
  const [error, action, pending] = useActionState(authenticate, null);

  return (
    <form action={action} className="m-auto flex w-72 flex-col gap-2">
      <input name="email" type="email" placeholder="Email" required className="border p-2" />
      <input name="password" type="password" placeholder="Password" required className="border p-2" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button name="mode" value="login" disabled={pending} className="border p-2">
        Log in
      </button>
      <button name="mode" value="signup" disabled={pending} className="border p-2">
        Sign up
      </button>
    </form>
  );
}
