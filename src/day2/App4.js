import { useState } from "react";

function App(){
    let [stateNum, setNum] = useState(0);

    return <>
        {/* 텍스트 출력 -> 숫자변수가 5이상이면 '큰 수' 아니면 '작은 수' 출력 */}
        {stateNum >= 5 ? "큰 수" : "작은 수"} {/* 삼항연산자 사용 */}
        <hr></hr>
        {/* 숫자변수 -> 버튼 클릭 시 숫자 1씩 증가, 증가는 무한대 가능 */} 
        {stateNum}<button onClick={()=>{
            setNum(stateNum+1);
        }}>숫자 증가!</button>
        {/* 숫자변수 -> 버튼 클릭 시 숫자 1씩 감소, 단 0미만 x */} 
        <button onClick={()=>{
            if (stateNum > 0){ // 조건 사용
                setNum(stateNum-1);
            }
        }}>숫자 감소!</button>
    </>
}
export default App;