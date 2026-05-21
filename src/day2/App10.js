// useRef 2

import { useEffect, useRef } from "react";

function App(){
    let idRef = useRef("");
    let pwdRef = useRef("");

    useEffect(()=>{ // 해당 컴포넌트가 실행될 때 딱 한번 실행됨.(파라미터(DependencyList)가 없을 때.)
        idRef.current.focus();
    })

    return <>
        <div>
            <label>아이디 : <input id="userId" ref={idRef}></input></label>
        </div>
        <div>
            <label>비밀번호 : <input ref={pwdRef} type="password"></input></label>
        </div>
        <button onClick={()=>{
            // 아이디 test , 비밀번호 1234aus '로그인 성공'
            // 아니면 '로그인 실패' 출력 후 아이디 input에 focus
            let id = idRef.current.value;
            let pwd = pwdRef.current.value;
            if(id === "test" && pwd === "1234"){
                alert("로그인 성공");
            }else{
                alert("로그인 실패");
                idRef.current.focus();
            }
        
            console.log(idRef.current.value); // current => input 태그를 나타냄
        }}>로그인</button>
    </>
}

export default App;