import { useCallback, useState, useEffect, useRef } from "react";

function App() {
  const [length, setlength] = useState(8);
  const [numberallowed, setnumberallowed] = useState(false);
  const [charallowed, setcharallowed] = useState(false);
  const [Password, setPassword] = useState("");

  const reference = useRef(null);

  const copytoclip = useCallback(() => {
    reference.current?.select();
    reference.current?.setSelectionRange(0, 3);
    window.navigator.clipboard.writeText(Password);
  }, [Password]);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberallowed) char += "1234567890";
    if (charallowed) char += "~`!@#$%^&*()/?<>";
    for (let i = 0; i < length; i++) {
      let indexValue = Math.floor(Math.random() * char.length + 1);
      pass += char.charAt(indexValue);
    }
    setPassword(pass);
  }, [length, numberallowed, charallowed, setPassword]);

  useEffect(passwordGenerator, [
    setnumberallowed,
    length,
    setcharallowed,
    passwordGenerator,
  ]);

  return (
    <>
      <div className="bg-gray-900 h-screen">
        <div className=" bg-gray-100 flex justify-center  max-w-[1000px] mx-96">
          <div className="bg-gray-400 rounded-full mt-12 items-center">
            Password Generator
          </div>
        </div>

        <div className=" bg-gray-300 flex justify-center items-center flex-col mt-12 max-w-[1000px] mx-96">
          <div className="flex my-3 max-w-[800px]">
            <input
              type="text"
              value={Password}
              className="outline-none w-full py-1 px-3 bg-gray-100"
              placeholder="Password"
              readOnly
              ref={reference}
            />
            <button
              onClick={copytoclip}
              className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer hover:bg-blue-400"
            >
              Copy
            </button>
          </div>
          <div className="flex my-3 max-w-[800px] space-x-2 ">
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              className="range cursor-pointer "
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />
            <div>{length}</div>
            <div>
              <label htmlFor="Numbers">Numbers</label>
              <input
                onChange={() => setnumberallowed((prev) => !prev)}
                type="checkbox"
                name="Numbers"
                id="Numbers"
              />
            </div>

            <div>
              <label htmlFor="Characters">Special Characters</label>
              <input
                onChange={() => setcharallowed((prev) => !prev)}
                type="checkbox"
                name="Characters"
                id="Characters"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
