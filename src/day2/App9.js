// useRef

import { useRef, useState } from "react";

function App(){
    let varNum = 1; // 랜더링이 되는 순간 초기화됨.
    let [stateNum, setNum] = useState(1); // useState()는 list[숫자 or 문자, 함수]를 return 해준다.
    let refNum = useRef(1);
    console.log(refNum.current);
    // set -> 랜더링을 시켜줌. useState로 만든 함수의 값을 변경하고 랜더링을 시켜줌!
    return <>
        <h3>{varNum}</h3>
        <div>
            <button onClick={()=>{
                varNum += 1;
                console.log(varNum);
            }}>varNum 증가!</button>
        </div>
        <hr></hr>
        <h3>{stateNum}</h3>
        <div>
            <button onClick={()=>{
                setNum(stateNum +1); // set함수 호출 ->랜더링
            }}>stateNum 증가!</button>
        </div>
        <hr></hr>
        <h3>{refNum.current}</h3>
        <div>
            <button onClick={()=>{
               refNum.current +=1;
               console.log(refNum.current); 
            }}> refNum 증가!</button>
        </div>
    </>
}
export default App;