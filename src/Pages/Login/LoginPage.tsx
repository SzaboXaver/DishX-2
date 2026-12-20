import { NavLink } from 'react-router-dom';
import {
  buttonClass,
  inputClass,
  labelClass,
  mainDivClass,
  h1Class,
  navLinkClass,
  divBetweenClass,
    h1ClassL
} from "../../classNames.ts";
import {useRef, useState} from "react";
import login from "../../database/login.ts";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("Welcome back!");
    const [status, setStatus] = useState("Sign in to find new interesting recipes or search for restaurants.");

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);


    function startResetTimer() {
        timeoutRef.current = setTimeout(() => {
            setMessage("Welcome back!");
            setStatus("Sign in to find new interesting recipes or search for restaurants.");
            timeoutRef.current = null;
        }, 5000);
    }

    async function handleSubmit() {
        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        if(!email || !password) {
            setMessage("Every field must be filled");
            setStatus("");
            startResetTimer();
            return;
        }
        const response = await login(email, password);
        if(response.status === 200) {
            setMessage(String(response.status));
            window.location.href = "/home";
        } else if(response.status === 400 && response.message) {
            setMessage(String(response.status));
            setStatus(response.message);
        }

        startResetTimer();
    }

  return (
  <>
      <title>DishX 2 - Login</title>
    <div className="min-h-screen grid grid-cols-[58%_42%]">
      <aside className="relative flex items-center justify-center bg-slate-900">
          <section>
            <div className="pointer-events-none absolute bottom-40 left-20 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl"></div>
            <div className="pointer-events-none absolute top-20 left-200 h-50 w-50 rounded-full bg-amber-400 blur-3xl"></div>
            <div className="pointer-events-none absolute bottom-30 left-250 h-20 w-20 rounded-full bg-pink-500 blur-2xl"></div>

            <h1 className={h1ClassL}>Dish<b>X</b> <u>2</u></h1>
            <h3 className="text-white text-3xl mb-5">{message}</h3>
            <p className="text-2xl text-white">{status}</p>
          </section>
      </aside>

        <main className={mainDivClass}>
            <section className="flex flex-col w-150 px-8 py-8">
                <h1 className={h1Class}>Sign in</h1>
                <label className={labelClass} htmlFor="email">Email</label>
                <input value={email} onChange={(e)=>setEmail(e.target.value)} className={inputClass} type="email" id="email" placeholder="Email Address"/>
                <label className={labelClass} htmlFor="password">Password</label>
                <input value={password} onChange={(e)=>setPassword(e.target.value)} className={inputClass} type="password" id="password" placeholder="Password"/>
                <section className={divBetweenClass}>
                    <button onClick={handleSubmit} className={buttonClass}>Sign in</button>
                    <NavLink to="/register" className={buttonClass}>Create account</NavLink>
                </section>

                <NavLink className={navLinkClass} to="">Did you forget your password?</NavLink>
            </section>
        </main>
    </div>
  </>
  );
}
