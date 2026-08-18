import { signOut } from "@/app/staff/actions";
import { getSupabaseServer } from "@/lib/supabase/server";

export const metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

/** Logout lives here, deliberately buried (§10 — sessions stay alive). */
export default async function SettingsPage() {
  const supabase = await getSupabaseServer();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-navy-900">Settings</h1>
      {user ? (
        <p className="mt-2 text-ink-soft">
          Signed in as <strong>{user.email}</strong>. You stay signed in on
          this phone — no need to log out unless it&rsquo;s not your device.
        </p>
      ) : null}

      <div className="mt-10 border-t border-line pt-6">
        <form action={signOut}>
          <button
            type="submit"
            className="rounded-sm border border-line bg-card px-5 py-3 text-sm font-semibold text-ink-soft active:bg-paper-deep"
          >
            Sign out on this device
          </button>
        </form>
      </div>
    </div>
  );
}
