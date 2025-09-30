import { useState } from "react";

import "./App.css";
import ButtonPlus from "./components/ButtonPlus";
import ButtonMin from "./components/ButtonMin";
import Count from "./components/Count";

function App() {
  const [count, setCount] = useState(0);

 const plus = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  const min = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div
        className="w-[600px] h-[300px] rounded-2xl bg-white shadow-[0px_16px_90px_0px_#13073414] flex justify-center items-center"
      >
        <div className="flex gap-3">
          <ButtonMin onClick={min} />
          <Count count={count} />
          <ButtonPlus onClick={plus} />
        </div>
      </div>
    </div>
  );
}

export default App;
