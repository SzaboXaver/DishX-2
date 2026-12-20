import { NavLink } from 'react-router-dom';
import {
  buttonClass,
  inputClass,
  labelClass,
  mainDivClass,
  h1Class,
  divBetweenClass,
  h1ClassL
} from "../../classNames.ts";
import {useRef, useState} from "react";
import registration from "../../database/registration.ts";

export default function RegistrationPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [message, setMessage] = useState("New foods ahead!");
  const [status, setStatus] = useState("Let's find something delicious to eat or share your ideas in one place.");

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function startResetTimer() {
    timeoutRef.current = setTimeout(() => {
      setMessage("New foods ahead!");
      setStatus("Let's find something delicious to eat or share your ideas in one place.");
      timeoutRef.current = null;
    }, 5000);
  }

  async function handleSubmit() {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if(!username || !email || !password || !password2) {
      setMessage("Every field must be filled");
      setStatus("");
      startResetTimer();
      return;
    }
    if(password !== password2) {
      setMessage("Passwords doesn't match");
      setStatus("");
      startResetTimer();
      return;
    }
    const response = await registration(username, email, password);
      if(response.status === 201 && response.message) {
        setMessage(String(response.status));
        setStatus(response.message);
      } else if(response.status === 400 && response.error) {
        setMessage(String(response.status));
        setStatus(response.error);
      }
      startResetTimer();
  }

  return (
      <>
        <title>DishX 2 - Registration</title>
        <div className="min-h-screen grid grid-cols-[58%_42%]">
          <aside className="relative flex items-center justify-center bg-slate-900">
            <section>
              <div className="pointer-events-none absolute bottom-40 left-20 h-80 w-80 rounded-full bg-red-600/30 blur-3xl"></div>
              <div className="pointer-events-none absolute top-20 left-200 h-50 w-50 rounded-full bg-green-400 blur-3xl"></div>
              <div className="pointer-events-none absolute bottom-30 left-250 h-20 w-20 rounded-full bg-blue-500 blur-2xl"></div>

              <h1 className={h1ClassL}>Dish<b>X</b> <u>2</u></h1>
              <h3 className="text-white text-3xl mb-5">{message}</h3>
              <p className="text-2xl text-white">{status}</p>
            </section>
          </aside>

          <main className={mainDivClass}>
            <section className="flex flex-col w-150 px-8 py-8">
              <h1 className={h1Class}>Registration</h1>
              <label className={labelClass}>Username</label>
              <input value={username} onChange={(e)=>setUsername(e.target.value)} className={inputClass} type="text" placeholder="Username" />
              <label className={labelClass} htmlFor="email">Email</label>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} className={inputClass} type="email" id="email" placeholder="Email Address" />
              <label className={labelClass} htmlFor="password">Password</label>
              <input value={password} onChange={(e)=>setPassword(e.target.value)} className={inputClass} type="password" id="password" placeholder="Password" />
              <label className={labelClass} htmlFor="password2">Password again</label>
              <input value={password2} onChange={(e)=>setPassword2(e.target.value)} className={inputClass} type="password" id="password2" placeholder="Password" />
              <section className={divBetweenClass}>
                <button onClick={handleSubmit} className={buttonClass}>Create account</button>
                <NavLink to="/login" className={buttonClass}>Back to login</NavLink>
              </section>
            </section>
          </main>
        </div>
      </>
  );
}
