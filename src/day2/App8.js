import { useState } from "react";

function App(){
    let [name, setName] = useState(""); // set을 사용해야 화면 랜더링 적용됨.
    return <>
        <div>{name}</div>
        <div>
            <input value={name} onChange={(e)=>{ // onChang = vue의 @Change
                setName(e.target.value); // e.target => (e)가 속한 태그 전체
            }}></input>
        </div>
    </>
}
export default App;