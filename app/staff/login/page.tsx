import { signIn } from "@/app/staff/actions";

export const metadata = { title: "Sign in" };

export default async function StaffLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto mt-10 w-full max-w-sm">
      <h1 className="font-display text-3xl font-bold text-navy-900">Sign in</h1>
      <p className="mt-2 text-ink-soft">The office, in your pocket.</p>

      {error ? (
        <p role="alert" className="mt-5 rounded-sm border border-[var(--color-danger)] bg-danger-soft px-4 py-3 text-[0.95rem] font-medium text-danger">
          That didn&rsquo;t match. Check the email and password and try again.
        </p>
      ) : null}

      <form action={signIn} className="mt-6 space-y-5">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" required autoComplete="email" inputMode="email" />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input className="input" id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <button
          type="submit"
          className="w-full rounded-sm bg-navy-800 px-6 py-4 text-lg font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700"
        >
          Sign in
        </button>
      </form>
      <p className="mt-6 text-sm text-ink-faint">
        You stay signed in on this phone once you&rsquo;re in.
      </p>
    </div>
  );
}
