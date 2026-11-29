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

import Card from "./Card"

export default function Catalog({ games }: CatalogProp) {

    const filteredGames = games.filter(r => isNaN(r.rating) === false && (r.cover))

    return (
        <>
    <h1>Top-Rated Games</h1>
        <div className="displayGames">
            
            {filteredGames.map((game) => (
                <Card key={game.id} game={game} />
            ))}
        </div>
        </>
    );
}
