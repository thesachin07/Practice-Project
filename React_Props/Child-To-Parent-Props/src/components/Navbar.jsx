import { useState } from "react";

const Navbar = (changeTheme) => {
  const [newTheme, setNewTheme] = useState('');
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          changeTheme.changeTheme(newTheme)
          setNewTheme(" ");
        }}
      >
        <input
          value={newTheme}
          type="text"
          placeholder="Enter your tag"
          onChange={(e) => setNewTheme(e.target.value)}
          className="border border-gray-50 rounded-2xl p-2 m-2 text-2xl text-white"
        ></input>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Navbar;
