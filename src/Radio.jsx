import { useState } from "react";

function Radio() {
  const [gender, setGender] = useState("male");
  const [city, setCity] = useState("nagpur");

  return (
    <div>
      <h2>Handle Radio and Dropdown</h2>

      <h3>Select Gender</h3>
      <input
        type="radio"
        name="gender"
        onChange={(event) => setGender(event.target.value)}
        checked={gender === "male"}
        value="male"
        id="male"
      />
      <label htmlFor="male">Male</label>

      <input
        type="radio"
        name="gender"
        onChange={(event) => setGender(event.target.value)}
        checked={gender === "female"}
        value="female"
        id="female"
      />
      <label htmlFor="female">Female</label>

      <h2>Selected Gender: {gender}</h2>

      <br />
      <br />

      <h3>Select City</h3>
      <select onChange={(event) => setCity(event.target.value)} value={city}>
        <option value="gondia">Gondia</option>
        <option value="nagpur">Nagpur</option>
        <option value="bhandara">Bhandara</option>
        <option value="pune">Pune</option>
      </select>

      <h3>Selected City: {city}</h3>
    </div>
  );
}

export default Radio;
