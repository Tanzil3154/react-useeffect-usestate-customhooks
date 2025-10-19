import React, { useState } from "react";

const Toggle = () => {
  const [toggle, setToggle] = useState(true);
  return (
    <div style={{ margin: "1rem", backgroundColor: "pink", padding: "1rem" }}>
      {toggle && (
        <p>
          One of the oldest moral stories, The Lion and The Mouse, is everyone’s favourite. 
          The story teaches the importance of friendships and that regardless of how big and powerful you are, you can always end up in trouble. 
          Moral education is best taught in the form of these stories that children can empathise with. 
          Little details in the story are important to teach kids big lessons. Here, we present the lion and mouse story with a moral for children of all ages.
        </p>
      )}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => {
            setToggle(!toggle);
          }}
        >
          {toggle ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
};

export default Toggle;