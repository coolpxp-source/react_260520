import { useState } from "react";

// useState 실습1
function App(){
    let varNum=1;
    let [stateNum, setNum] = useState(1);  // useState : set으로 랜더링 해도 값이 유지된다.

    // let num_ = useState(1);
    // let num = num_[0];
    // let setNum = num_[1];

    return <>
        {varNum}
        <button onClick={()=>{
            varNum++;
            console.log(varNum);
        }}>클릭</button>
        <hr></hr>
        {stateNum}
        <button onClick={()=>{
           setNum(stateNum+1); // set함수 : 받은 숫자를 받고 화면을 다시 랜더링
        }}>클릭2</button>

    </>
}

export default App;