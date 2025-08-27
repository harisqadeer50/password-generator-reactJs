import React from "react";
import { useState, useCallback, useEffect } from "react";

function PasswordGen() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [showToast, setShowToast] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}<>:?|[]";

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(index);
    }
    setPassword(pass);
  }, [numberAllowed, length, charAllowed, setPassword]);

  const copyPassword = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="w-full max-w-md mx-auto my-32 shadow-md rounded-lg px-4 py-6  text-blue-500 bg-gray-800 text-center">
      <h1 className="text-2xl font-bold mb-4">Password Generator</h1>

      <p className="bg-white text-black p-2 rounded">{password}</p>

      <div className="mt-4 flex flex-col gap-2">
        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <label>Length: {length}</label>

        <label>
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          Include Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          Include Special Characters
        </label>
      </div>

      <div className="flex justify-center gap-3 ">
        <button
          onClick={passwordGenerator}
          className="bg-blue-500 cursor-pointer text-white mt-4 px-4 py-2 rounded"
        >
          Generate New Password
        </button>
        <button
          onClick={copyPassword}
          className="bg-blue-500 cursor-pointer text-white mt-4 px-4 py-2 rounded"
        >
          Copy
        </button>
      </div>
      {showToast && (
        <div className="fixed bottom-10 right-5 bg-green-500 text-white px-4 py-2 rounded shadow-md ">
          {password} Copied SuccesFully!
        </div>
      )}
    </div>
  );
}

export default PasswordGen;
