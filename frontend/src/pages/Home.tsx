import { useEffect, useState } from "react";
import Catalog from "../components/Catalog";
import { useNavigate } from "react-router-dom";

function Home() {
    const [games, setGames] = useState([]);
    const [search, setSearch] = useState("");
    const [authenticated, setAuthenticated] = useState(false);
    const [authChecked, setAuthChecked] = useState(false);
    const nav = useNavigate();

    useEffect(() => {
        const timeout = setTimeout(async () => {
            const url = search.trim()
                ? `http://localhost:5000/search?q=${encodeURIComponent(search)}`
                : "http://localhost:5000/popularGames";

            const response = await fetch(url);
            const data = await response.json();

            setGames(data);
        }, 500);

        return () => clearTimeout(timeout);
    }, [search]);

    useEffect(() => {
        async function checkAuth() {
            try {
                const response = await fetch("http://localhost:5000/profile", {
                    credentials: "include",
                });

                setAuthenticated(response.ok);
            } catch (error) {
                console.error(error);
                setAuthenticated(false);
            } finally {
                setAuthChecked(true);
            }
        }

        checkAuth();
    }, []);

    return (
        <div id="viewport">
            <nav id="nav">
                <input
                    id="search"
                    type="text"
                    placeholder="Search games..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="navButtons">
                    {authChecked &&
                        (authenticated ? (
                            <button onClick={() => nav("/profile")}>Me</button>
                        ) : (
                            <>
                                <button onClick={() => nav("/login")}>
                                    Sign In
                                </button>
                                <button onClick={() => nav("/signup")}>
                                    Sign Up
                                </button>
                            </>
                        ))}
                </div>
            </nav>

            <Catalog games={games} />
        </div>
    );
}

export default Home;
