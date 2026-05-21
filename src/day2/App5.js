import { useState } from "react"

function A(){
    return<>
        <h3>A컴포넌트</h3>
    </>
}
function B(){
    return<>
        <h3>B컴포넌트</h3>
    </>
}
function C(){
    return<>
        <h3>C컴포넌트</h3>
    </>
}

function App(){
    let [menu, setMenu] = useState("clear");
    return<>
    {/* 컴포넌트 출력(중복 호출x) */}
        <hr></hr>
        <button onClick={()=>{
                setMenu("A");
            }}>A컴포넌트 호출
        </button>
        <button onClick={()=>{
            setMenu("B");
        }}>B컴포넌트 호출
        </button>
        <button onClick={()=>{
            setMenu("C");
        }}>C컴포넌트 호출
        </button>
        <button onClick={()=>{
            setMenu("clear");
        }}>클리어
        </button>
        <hr></hr>
        {menu == "A" ? <A></A> : menu == "B" ? <B></B> : menu == "C" ? <C></C> : ""}
        {/* 위와 아래는 같은 삼항연잔자 */}
        {/* {menu == "A" ? <A></A> : ""}
        {menu == "B" ? <B></B> : ""}
        {menu == "C" ? <C></C> : ""} */}
    </>
}

export default App;