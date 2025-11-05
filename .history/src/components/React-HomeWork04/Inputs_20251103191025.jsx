import React, { use, useState } from "react";

const Inputs = () => {
    const [name, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("18")

    return (
        <div>
            <h2>Your Name is:{name}</h2>
            <input type="text"
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <h2>Your LastName is:{lastName}</h2>
            <input type="text"
                placeholder="Enter Your Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
            />
            <h2>Your Age is: {age}</h2>
            <input type="text"
                placeholder="Enter Your Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            <p>My name is {name} and my last name is   {lastName} and my age is {age} </p>
        </div>
    )
}

export default Inputs



//napravi komponenta so states da ima 3 inputi, name, lastName i age i za site ti trebaat states znaci ti trebaat 3 states