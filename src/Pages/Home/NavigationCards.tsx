
import exploreDishes from "../../assets/explore_dishes.jpeg";
import mapImage from "../../assets/map3.png";

const cards = [
    {
        title: "Feed",
        type: "gradient",
        background: "bg-gradient-to-br from-amber-100 via-white to-violet-200",
        titleColor: "text-slate-900",
        decorations: [
            "h-48 w-48 -top-10 -left-10 bg-amber-400/80",
            "h-40 w-40 top-20 -right-10 bg-violet-500/70",
            "h-24 w-24 bottom-10 left-20 bg-pink-500/70",
        ],
    },
    {
        title: "Dishes",
        image: exploreDishes,
        titleColor: "text-white",
    },
    {
        title: "Restaurants",
        image: mapImage,
        titleColor: "text-white",
    },
    {
        title: "Bookmarks",
        type: "gradient",
        background: "bg-gradient-to-br from-slate-950 via-slate-800 to-violet-950",
        titleColor: "text-white",
        decorations: [
            "h-48 w-48 -top-10 -left-10 bg-violet-500/50",
            "h-40 w-40 top-20 -right-10 bg-amber-400/70",
            "h-24 w-24 bottom-10 left-20 bg-pink-500/60",
        ],
    },
];

export default function NavigationCards() {
    return (
        <section className="w-full px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {cards.map((card) => (
                    <article
                        key={card.title}
                        className="group relative min-w-0 cursor-pointer"
                    >
                        <div
                            className={`
                                relative aspect-[3/4] w-full
                                overflow-hidden rounded-3xl
                                shadow-lg
                                transition-all duration-500 ease-out
                                motion-safe:group-hover:-translate-y-2
                                motion-safe:group-hover:scale-[1.03]
                                group-hover:shadow-2xl
                            `}
                        >
                            {card.image ? (
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="
                                        absolute inset-0 h-full w-full
                                        object-cover
                                        blur-[2px]
                                        transition-[filter] duration-500
                                        group-hover:blur-none
                                    "
                                />
                            ) : (
                                <div
                                    className={`
                                        absolute inset-0
                                        overflow-hidden
                                        ${card.background}
                                    `}
                                >
                                    {card.decorations?.map((decoration, i) => (
                                        <div
                                            key={i}
                                            className={`
                                                absolute rounded-full
                                                blur-2xl
                                                transition-transform duration-700
                                                group-hover:scale-125
                                                group-hover:blur-none
                                                ${decoration}
                                            `}
                                        />
                                        ))}
                                </div>
                            )}

                            {/* Bottom gradient for readable titles */}
                            <div className="
                                absolute inset-0
                                bg-gradient-to-t
                                from-black/50 via-transparent to-transparent
                                pointer-events-none
                            " />

                            <h2
                                className={`
                                    absolute bottom-6 left-6
                                    text-2xl font-bold tracking-tight
                                    sm:text-3xl
                                    pointer-events-none
                                    ${card.titleColor}
                                `}
                            >
                                {card.title}
                            </h2>
                        </div>
                    </article>
                ))}

            </div>
        </section>
    );
}

