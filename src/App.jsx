import React, {useRef, useState} from "react";
import HTMLFlipBook from "react-pageflip";
import backgrounds from "./data/background";

const App = React.forwardRef(() => {
  return (
    <div className="bg-black opacity-50">
      <HTMLFlipBook
        width={375}
        height={500}
        className="shadow-xl"
        // mobileScrollSupport={true}
        showCover={false}
      >
        {backgrounds.map((b, index) => [
          <div className="demoPage flex flex-col space-y-5 h-full">
            <img
              key={`${index}-0`}
              src={b.gallery[0]}
              className="w-full h-1/2 object-cover"
              alt={`${b.title}-1`}
            />
            <img
              key={`${index}-1`}
              src={b.gallery[1]}
              className="w-full h-1/2 object-cover"
              alt={`${b.title}-2`}
            />
          </div>,
          <div className="demoPage">
            <img
              key={`${index}-2`}
              src={b.gallery[2]}
              className="demoPage w-full h-full object-cover"
              alt={`${b.title}-3`}
            />
          </div>,
        ])}
      </HTMLFlipBook>
    </div>
  );
});

export default App;
