import {NavLink} from "react-router-dom";
import NavigationCards from "./NavigationCards.tsx";
import UserProfileCard from "./UserProfileCard.tsx";
import RecipeCreateForm from "./RecipeCreateForm.tsx";

export default function HomePage() {
    return (
        <>
        <title>DishX 2 - Home</title>
            <nav className="bg-slate-800 w-100vh h-10 text-center text-3xl text-white">
                <div>
                    <NavLink to="">Home</NavLink>
                </div>
            </nav>
            <NavigationCards />
            <hr />
            <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
                <UserProfileCard />
                <RecipeCreateForm />
            </main>
        </>
    );
}