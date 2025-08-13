import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";
import ShowButton from "./ShowButton";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [limit, setLimit] = useState(5);

  const fetchUsers = async (limitValue) => {
    try {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users?_limit=${limitValue}`
      );
      
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers(limit);
  }, [limit]);

  return (
    <div className="p-6">
      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card
            key={user.id}
            name={user.name}
            email={user.email}
            street={user.address.street}
            zipcode={user.address.zipcode}
            city={user.address.city}
          />
        ))}
      </div>

      {/* Toggle Button */}
      <div className="flex justify-center mt-6">
        {limit === 5 ? (
          <ShowButton
            onClick={() => setLimit(100)}
            label="Show All Users"
            color="blue"
          />
        ) : (
          <ShowButton
            onClick={() => setLimit(5)}
            label="Show Less"
            color="gray"
          />
        )}
      </div>
    </div>
  );
}

