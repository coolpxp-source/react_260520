// 복습 7

function A(props){
    return <>
        <button onClick={()=>{
            alert("함수1");
        }}>함수1(직접 작성)</button>
        <hr></hr>
        {props.onFunc != null ? 
        <button onClick={()=>{
            props.onFunc();
        }}>함수2(props로 받은 함수)</button> : null}
    </>
}

function B(props){
    return <>
        <div>
            <a href="/" id="HelloReact" onClick={(e)=>{
                e.preventDefault();
                alert(e.target.id);
            }}>a태그</a>
        </div>
        <button onClick={()=>{
            props.onFunc(3,5);
        }}>B컴포넌트버튼</button>
    </>
}


function App(){
    function test1(){
        alert("리액트 수업시간");
    }

    function test2(x, y){
        alert(x+y);
    }


    return <>
    {/* 1번 방식 */}
        <A onFunc={()=>{
            alert("안녕?");
        }}></A>
        <div style={{margin : "20px"}}>=========================================</div>
    {/* 2번 방식 */}
        <A onFunc={test1}></A> {/* 함수 넣을 때 주의! ()붙여서 호출하지 않도록. */}
        <div style={{margin : "20px"}}>=========================================</div>
        <B onFunc={test2}></B>
    </>
}
export default App;