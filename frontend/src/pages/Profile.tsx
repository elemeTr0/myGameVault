import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import userIcon from "../assets/user.png";

interface User {
    id: number;
    username: string;
}

export default function Profile() {
    console.log("Profile component rendered");
    const nav = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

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

    if (loading) return <p>Loading...</p>;

    if (!user) return null;

    return (
        <div className="profileViewport">
            <div className="profileInfo">
                <img src={userIcon} alt="User profile" />
                <div>
                <h1>{user.username}'s Profile</h1>

                <p>User ID: {user.id}</p>
                
                <a style={{"color": "red", "cursor": "pointer" }} onClick={handleLogout}>Log out</a>
                </div>
            </div>

            <div className="profileContent">
                <div id="favGames">
                    <h1>Favorite Games</h1>
                </div>
                <div id="sideBar">

                </div>
            </div>
        </div>
    );
}
