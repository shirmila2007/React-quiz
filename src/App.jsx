import React from "react";
import Sign_in from "./assets/component/sign_in";
import Questioncard from "./assets/component/questioncard";
import { Data } from "./assets/component/data";

export default function App() {

  const user = Data(state => state.user);

  return (
    <div>
      {!user ? <Sign_in /> : <Questioncard />}
    </div>
  );
}