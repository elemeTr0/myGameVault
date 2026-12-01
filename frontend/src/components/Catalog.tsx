
import Card from "./Card";
import { useState, useEffect } from "react";

type Game = {
    id: number;
    name: string;
    rating: number;
    url: string;
    cover: {
        image_id: string;
    };
};

type CatalogProp = {
    games: Game[];
};

export default function Catalog({ games }: CatalogProp) {
    const filteredGames = games.filter(
        r => isNaN(r.rating) === false && r.cover
    );

    const [openMenu, setOpenMenu] = useState<number | null>(null);

    useEffect(() => {
        function handleClick() {
            setOpenMenu(null);
        }

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    return (
        <>
            <h1>Top-Rated Games</h1>

            <div className="displayGames">
                {filteredGames.map((game) => (
                    <Card
                        key={game.id}
                        game={game}
                        openMenu={openMenu}
                        setOpenMenu={setOpenMenu}
                    />
                ))}
            </div>
        </>
    );
}
