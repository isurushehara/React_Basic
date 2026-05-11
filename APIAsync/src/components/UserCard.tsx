import type { User } from "../types/user";

type Props = {
    user: User;
};

function UserCard({ user }: Props) {
    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
            }}
        >
            <h3>{user.name}</h3>
            <p>{user.email}</p>
        </div>
    );
}

export default UserCard;