import { signIn } from "@/lib/auth";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900">
      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-8 flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3 20 -3 6h2l3-10L12 2zm-4 6.833l2.167 5.833 5.833-2.167L15.5 9.5l-5.5 3.5 2.167 5.833-5.833 2.167L9.5 15l-5.5 3.5-2.167-5.833 5.833-2.167L4.5 9.5l5.5-3.5 2.167-5.833-5.832-2.167L1.5 4.5l5.833 2.167 2.167-5.833L7.5 1.5l5.5 3.5 2.167 5.833 5.833-2.167L13.5 7.5l2.167 5.833-5.833-2.167L15.5 13.5l5.5 3.5 2.167-5.833-5.832 2.167z"/>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Hirenza.ai</h2>
        <p className="text-zinc-600 dark:text-zinc-400">Create your account</p>

        <div className="w-full">
          <button
            onClick={() => signIn("credentials", { redirect: false })}
            className="w-full bg-primary text-white py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Create Account
          </button>
        </div>

        <p className="text-zinc-500 text-sm mt-4">
          Already have an account? <a href="/login" className="text-primary font-medium hover:underline">Sign in</a>
        </p>
      </div>
    </div>
  );
}
