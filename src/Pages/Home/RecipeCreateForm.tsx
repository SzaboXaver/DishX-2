export default function RecipeCreateForm() {
    const inputStyle = "min-w-0 rounded-xl border resize-none dark:text-white text-slate-950 border-slate-300 px-3 py-3 outline-none focus:border-slate-800 focus:ring-2 focus:ring-slate-100 shadow-ms focus:shadow-md";
    return(
    <section className="
                rounded-3xl border border-slate-200
                bg-white dark:bg-transparent
                sm:p-8
            ">
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Create a recipe
            </h2>
            <p className="mt-2 text-sm text-slate-500">
                Share your favorite dishes with the community.
            </p>
        </div>

        <form className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-2">
                    <label htmlFor="postTextInput" className="font-semibold text-slate-700 dark:text-white">
                        What's in your mind?
                    </label>
                    <textarea
                        id="postTextInput"
                        rows={4}
                        className={inputStyle}
                        placeholder="What's in your mind today?"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="recipeTitleInput" className="font-semibold text-slate-700 dark:text-white">
                        Recipe title
                    </label>
                    <input
                        type="text"
                        id="recipeTitleInput"
                        className={inputStyle}
                        placeholder="Creamy Garlic Pasta"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">

                    <div className="flex flex-col gap-2">
                        <label htmlFor="prepTimeInput" className="font-semibold text-slate-700 dark:text-white">
                            Prep time
                        </label>
                        <input
                            type="number"
                            id="prepTimeInput"
                            min="1"
                            className={inputStyle}
                            placeholder="25 min"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="servingsInput" className="font-semibold text-slate-700 dark:text-white">
                            Servings
                        </label>
                        <input
                            type="number"
                            id="servingsInput"
                            min="1"
                            className={inputStyle}
                            placeholder="4"
                        />
                    </div>

                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="difficultySelect" className="font-semibold text-slate-700 dark:text-white">
                        Difficulty
                    </label>
                    <select
                        id="difficultySelect"
                        className="
                                    rounded-xl border border-slate-300
                                    bg-white px-3 py-3 outline-none
                                    focus:border-slate-500
                                    focus:ring-2 focus:ring-slate-100
                                    shadow-xl dark:bg-slate-700
                                    text-slate-950 dark:text-white
                                "
                    >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-2">
                    <label htmlFor="ingredientsInput" className="font-semibold text-slate-700 dark:text-white">
                        Ingredients
                    </label>
                    <textarea
                        id="ingredientsInput"
                        rows={4}
                        className={inputStyle}
                        placeholder="Flour, Eggs, Sugar..."
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="instructionsInput" className="font-semibold text-slate-700 dark:text-white">
                        Instructions
                    </label>
                    <textarea
                        id="instructionsInput"
                        rows={5}
                        className={inputStyle}
                        placeholder="Describe the cooking process..."
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="imageFileInput" className="font-semibold text-slate-700 dark:text-white">
                        Recipe picture
                    </label>
                    <input
                        type="file"
                        id="imageFileInput"
                        accept="image/*"
                        className={inputStyle}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="hashtags" className="font-semibold text-slate-700 dark:text-white">
                        Hashtags
                    </label>
                    <input
                        type="text"
                        id="hashtags"
                        className={inputStyle}
                        placeholder="#pasta #homemade"
                    />
                </div>

            </div>

            {/* SETTINGS */}
            <div className="
                        flex flex-col gap-5 border-t
                        border-slate-200 pt-6
                        lg:col-span-2
                        sm:flex-row sm:items-end sm:justify-between
                    ">

                <div className="flex flex-col gap-2 sm:w-64">
                    <label htmlFor="visibilitySelect" className="font-semibold text-slate-700 dark:text-white">
                        Post visibility
                    </label>
                    <select
                        id="visibilitySelect"
                        className="
                                    rounded-xl border border-slate-300
                                    bg-white px-3 py-3 outline-none
                                    focus:border-slate-500
                                    focus:ring-2 focus:ring-slate-100
                                    shadow-xl dark:bg-slate-700
                                    text-slate-950 dark:text-white
                                "
                    >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                    </select>
                </div>

                <button
                    type="submit"
                    id="submitRecipeBtn"
                    className="
                                rounded-xl bg-amber-500
                                px-8 py-3 font-bold text-white
                                shadow-md transition-all duration-200
                                hover:-translate-y-0.5
                                hover:bg-amber-600 hover:shadow-lg
                                focus-visible:outline-2
                                focus-visible:outline-offset-2
                                focus-visible:outline-amber-600
                                cursor-pointer
                            "
                >
                    Post Recipe
                </button>

            </div>

        </form>
    </section>
    )
}