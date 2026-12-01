
type Game = {
    id: number;
    name: string;
    rating: number;
    url: string;
    cover: {
        image_id: string;
    };
};

type CardProps = {
    game: Game;
    openMenu: number | null;
    setOpenMenu: React.Dispatch<React.SetStateAction<number | null>>;
};

export default function Card({ game, openMenu, setOpenMenu }: CardProps) {

    const isOpen = openMenu === game.id;
    const rating = game.rating / 20;

    async function updateStatus(newStatus: string) {
    try {
        const response = await fetch("http://localhost:5000/user-games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                gameId: game.id,
                status: newStatus.toLowerCase().replaceAll(" ", "_")
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update game status");
        }
        setOpenMenu(null);

    } catch (error) {
        console.error(error);
    }
}

    return (
        <div className="gameCard">
            {game.cover?.image_id ? (
                <img
                    src={`https://images.igdb.com/igdb/image/upload/t_cover_big/${game.cover.image_id}.jpg`}
                    alt={game.name}
                />
            ) : (
                <div className="no-cover">No cover available</div>
            )}

            <div className="gameCardInfo">
                <h2>{game.name}</h2>

                <div className="gameCardBottom">
                    <p className="rating">⭐ {rating.toFixed(1)}</p>
                </div>
            </div>
            <div className="gameMenu">
                <button
                    className="menuButton"
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenu(isOpen ? null : game.id);
                    }}
                >
                    ⋮
                </button>

                {isOpen && (
                    <div
                        className="gameDropdown"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {["Finished", "Dropped", "Want To Play"].map(
                            (option) => (
                                <button
                                    key={option}
                                    onClick={() => updateStatus(option)}
                                >
                                    {option}
                                </button>
                            ),
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
