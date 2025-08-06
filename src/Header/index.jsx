import axios from "axios";
import "./Header.css";
import { useEffect, useState } from "react";
// import { response } from "express";
import User from "../pages/User";
const Header = () => {
  const [Users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => {
        console.log(res);

        setUsers(res.data.users);
      })

      .catch((err) => {
        console.error("Error fetching:", err);
      });

    console.log("users data", Users);
  }, []);

  const searchHandelar = () => {
    console.log("serch query", searchQuery);

    const filteredUsers = Users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    console.log("filtered users", filteredUsers);
    setUsers(filteredUsers);
    {
      Users.map((user) => <User key={user.id} user={user} />);
    }
  };

  const filterHandeler = (e) => {
    let gender1 = e.target.value;
    console.log("asfjsklfasjfk", gender1);

    let sortedData = Users.filter((gender2) => {
      console.lod(gender2.gender);
      Users.gender === gender1
        ? console.log("this is the ", gender1)
        : console.log(Users.gender);
    });
  };

  return (
    <div style={{ width: "100%" }}>
      <div className="searchingbar">
        <input
          type="text"
          placeholder="search the user"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button className="btn" onClick={searchHandelar}>
          search
        </button>

        <select name="" id="" className="btn" onChange={filterHandeler}>
          <option value="male" >male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {Users.map((user) => (
        <User key={user.id} user={user} />
      ))}
    </div>
  );
};

export default Header;
