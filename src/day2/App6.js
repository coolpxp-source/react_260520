import { useState } from "react"

function Sample(props){ //  컴포넌트 A~C를 하나로
    return<>
        <h3>{props.txt}</h3>
        <button onClick={()=>{
            props.onPrint(props.txt);
        }}>클릭!</button>
        {/* A버튼 호출 + 클릭 시 'A컴포넌트 호출' 이 내용을 alert로 출력 */}
        {/* B버튼 호출 + 클릭 시 'B컴포넌트 호출' 이 내용을 confirm로 출력 */}
        {/* C버튼 호출 + 클릭 시 'C컴포넌트 호출' 이 내용을 promt로 출력 */}
    </>
}

function Sample2(props){ //  컴포넌트 A~C를 하나로
    return<>
        <h3>{props.txt}</h3>
        <button onClick={()=>{
            props.onPrint(props.txt, props.kind);
        }}>클릭!</button>
        {/* A버튼 호출 + 클릭 시 'A컴포넌트 호출' 이 내용을 alert로 출력 */}
        {/* B버튼 호출 + 클릭 시 'B컴포넌트 호출' 이 내용을 confirm로 출력 */}
        {/* C버튼 호출 + 클릭 시 'C컴포넌트 호출' 이 내용을 promt로 출력 */}
    </>
}

function App(){
    let [txt, setTxt] = useState("");
    let [kind, setKind] = useState("");
    let onPrint=(txt, kind)=>{
        if(kind == "A"){
            alert(txt);
        }else if(kind == "B"){
            window.confirm(txt);
        }else if(kind == "C"){
            prompt(txt);
        }else{
            alert("clear");
        }
    };

    return<>
        {/* 컴포넌트 출력(중복 호출x) */}
        {txt != "" ? 
            <Sample 
            txt={txt} 
            onPrint={kind == "A" ? (txt)=>{alert(txt)} : kind == "B" ? (txt)=>{window.confirm(txt)} :(txt)=>{prompt(txt)}}>
            </Sample> : null}
        {/* 위랑 아래랑 같은 코드, + 아래는 함수를 따로 뺌 */}
        {txt != "" ? <Sample2 txt={txt} kind={kind} onPrint={onPrint}></Sample2> : null}
        <hr></hr>
        <button onClick={()=>{
                setTxt("A 컴포넌트 호출");
                setKind("A");
            }}>A컴포넌트 호출
        </button>
        <button onClick={()=>{
            setTxt("B 컴포넌트 호출");
            setKind("B");
        }}>B컴포넌트 호출
        </button>
        <button onClick={()=>{
            setTxt("C 컴포넌트 호출");
            setKind("C");
        }}>C컴포넌트 호출
        </button>
        <button onClick={()=>{
            setTxt("");
            setKind("");
        }}>클리어
        </button>
        <hr></hr>
        {/* {txt != "" ? <Sample txt={txt} onPrint={()=>{
            alert(txt);
        }}></Sample> : null} */}

    </>
}

export default App;