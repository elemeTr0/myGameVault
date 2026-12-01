import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import userIcon from "../assets/user.png";

import "../Profile.css";

interface User {
    id: number;
    username: string;
}

type UserGame = {
    id: number;
    name: string;
    rating: number;
    cover?: {
        image_id: string;
    };
    status: string;
};

export default function Profile() {
    console.log("Profile component rendered");
    const nav = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [games, setGames] = useState<UserGame[]>([]);
    const [selectedStatus, setSelectedStatus] = useState("finished");

    useEffect(() => {
        async function getProfile() {
            try {
                const response = await fetch("http://localhost:5000/profile", {
                    credentials: "include",
                });

                console.log("Profile status:", response.status);

                const data = await response.json();
                console.log("Profile response:", data);

                if (!response.ok) return;

                setUser(data.user);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        getProfile();
    }, []);
    useEffect(() => {
        async function getUserGames() {
            try {
                const response = await fetch(
                    "http://localhost:5000/user-games",
                    {
                        credentials: "include",
                    },
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch games");
                }

                const data = await response.json();

                setGames(data);

                console.log("First game:", data[0]);
                console.log(
                    "Statuses:",
                    data.map((game: UserGame) => game.status),
                );
            } catch (error) {
                console.error(error);
            }
        }

        getUserGames();
    }, []);

    const filteredGames = games.filter(
        (game) => game.status === selectedStatus,
    );

    console.log("All games:", games);
    console.log("Filtered games:", filteredGames);

    async function handleLogout() {
        try {
            const response = await fetch("http://localhost:5000/logout", {
                method: "POST",
                credentials: "include",
            });

            if (!response.ok) {
                console.error("Logout failed");
                return;
            }

            nav("/");
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        if (!loading && !user) {
            nav("/login");
        }
    }, [loading, user, nav]);

    function goHome() {
        nav("/");
    }

    if (loading) return <p>Loading...</p>;

    if (!user) return null;

    return (
        <div className="profileViewport">
            <nav id="nav">
                <div className="auth-header">
                    <h1 onClick={goHome} style={{ cursor: "pointer" }}>
                        GAME<span>VAULT</span>
                    </h1>
                </div>
            </nav>

            <div className="profileInfo">
                <img src={userIcon} alt="User profile" />
                <div>
                    <h1>{user.username}'s Profile</h1>

                    <p>User ID: {user.id}</p>

                    <a
                        style={{ color: "red", cursor: "pointer" }}
                        onClick={handleLogout}
                    >
                        Log out
                    </a>
                </div>
            </div>

            <div className="profileContent">
                <div id="favGames">
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                        <option value="finished">Finished</option>
                        <option value="dropped">Dropped</option>
                        <option value="want_to_play">Want To Play</option>
                    </select>

                    <div className="profileGames">
                        {filteredGames.map((game) => (
                            <div className="gameCard" key={game.id}>
                                {game.cover?.image_id ? (
                                    <img
                                        src={`https://images.igdb.com/igdb/image/upload/t_cover_big/${game.cover.image_id}.jpg`}
                                        alt={game.name}
                                    />
                                ) : (
                                    <div className="no-cover">
                                        No cover available
                                    </div>
                                )}

                                <div className="gameCardInfo">
                                    <h2>{game.name}</h2>
                                    <p className="rating">
                                        ⭐{" "}
                                        {game.rating
                                            ? (game.rating / 20).toFixed(1)
                                            : "N/A"}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <aside id="sideBar">
                    <section className="profileStats">
                        <h2>Gaming Stats</h2>
                        <div className="statItem">
                            <span>Games Finished</span>
                            <strong>
                                {
                                    games.filter((g) => g.status === "finished")
                                        .length
                                }
                            </strong>
                        </div>
                        <div className="statItem">
                            <span>Games Dropped</span>
                            <strong>
                                {
                                    games.filter((g) => g.status === "dropped")
                                        .length
                                }
                            </strong>
                        </div>
                        <div className="statItem">
                            <span>Want To Play</span>
                            <strong>
                                {
                                    games.filter(
                                        (g) => g.status === "want_to_play",
                                    ).length
                                }
                            </strong>
                        </div>
                    </section>

                    <section className="profileAchievements">
                        <h2>Achievements</h2>
                        <p>No achievements yet.</p>
                    </section>

                    <section className="profileFriends">
                        <h2>Friends</h2>
                        <p>Friends feature coming soon.</p>
                    </section>
                </aside>
            </div>
        </div>
    );
}
