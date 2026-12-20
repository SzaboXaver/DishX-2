import avatar from "../../assets/avatar.jpg";

export default function UserProfileCard() {
    return (
    <section className="
                rounded-3xl border border-slate-200
                bg-slate-300 p-6 shadow-sm
                sm:p-8 dark:bg-slate-600
            ">
        <div className="
                    flex flex-col items-center gap-8
                    md:flex-row md:items-start

                ">

            {/* Avatar and actions */}
            <div className="flex flex-col items-center gap-4">
                <img
                    src={avatar}
                    alt="Profile avatar"
                    className="
                                h-32 w-32 rounded-full
                                border-4 border-slate-100
                                object-cover shadow-lg
                                sm:h-40 sm:w-40
                            "
                />

                <div className="flex w-full flex-col gap-2">
                    <button
                        type="button"
                        className="
                                    rounded-xl border border-slate-800
                                    px-5 py-2.5 text-sm font-medium
                                    transition-colors duration-200
                                    hover:bg-slate-200
                                    focus-visible:ring-2
                                    focus-visible:ring-slate-500
                                    cursor-pointer text-slate-800 dark:text-white
                                "
                    >
                        Change picture
                    </button>

                    <button
                        type="button"
                        className="
                                    rounded-xl border border-amber-300
                                    px-5 py-2.5 text-sm font-medium
                                    text-amber-700
                                    transition-colors duration-200
                                    hover:bg-amber-200
                                    focus-visible:ring-2
                                    focus-visible:ring-amber-500
                                    cursor-pointer
                                "
                    >
                        Remove picture
                    </button>

                    <button
                        type="button"
                        className="
                                    rounded-xl border border-red-300
                                    px-5 py-2.5 text-sm font-medium
                                    text-red-600
                                    transition-colors duration-200
                                    hover:bg-red-200
                                    focus-visible:ring-2
                                    focus-visible:ring-red-500
                                    cursor-pointer
                                "
                    >
                        Sign out
                    </button>

                    <button
                        type="button"
                        className="
                                    rounded-xl border border-slate-500
                                    px-5 py-2.5 text-sm font-medium
                                    text-slate-600
                                    dark:text-white
                                    transition-colors duration-200
                                    hover:bg-slate-950
                                    hover:text-white
                                    focus-visible:ring-2
                                    focus-visible:ring-slate-500
                                    cursor-pointer
                                "
                    >
                        Switch to dark theme
                    </button>

                    <button
                        type="button"
                        className="
                                    rounded-xl border border-green-300
                                    px-5 py-2.5 text-sm font-medium
                                    text-white-600
                                    transition-colors duration-200
                                    hover:bg-green-200
                                    focus-visible:ring-2
                                    focus-visible:ring-green-500
                                    cursor-pointer
                                    text-slate-800 dark:text-white
                                "
                    >
                        Switch to Hungarian language
                    </button>
                </div>
            </div>

            {/* Profile information */}
            <div className="flex-1 w-full space-y-6">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Welcome Xaver86!
                    </h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-white">
                        Manage your profile and discover your activity.
                    </p>
                </div>

                <div>
                    <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
                        Profile information
                    </h2>

                    <div className="
                                grid grid-cols-2 gap-3
                                sm:grid-cols-4
                                mt-20
                            ">
                        {[
                            { label: "Follows", value: "120" },
                            { label: "Following", value: "3,200" },
                            { label: "Favorites", value: "34" },
                            { label: "Likes", value: "1,234" },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="
                                            rounded-2xl bg-slate-50
                                            p-4 text-center
                                            hover:bg-slate-100
                                            dark:bg-slate-400
                                            transition-all duration-500 ease-out
                                            motion-safe:hover:-translate-y-2
                                            motion-safe:hover:scale-[1.03]
                                            motion-safe:hover:shadow-2xl
                                            cursor-default
                                        "
                            >
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {stat.value}
                                </p>
                                <p className="mt-1 text-sm text-slate-700 dark:text-white">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    </section>
    )
}