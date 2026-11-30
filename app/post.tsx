"use client";

import axios from "axios";

export default function Home() {

  const handleSubmit = async () => {

    const userData = {
      name: "Rahul",
      email: "rahul@gmail.com"
    };

    const response = await axios.post(
      "/api/users",
      userData
    );

    console.log(response.data);
  };

  return (
    <button onClick={handleSubmit}>
      Submit
    </button>
  );
}