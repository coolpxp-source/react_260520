// 복습1 : 컴포넌트

function Text(props){
    return <>
        <div style={{color : props.color, fontWeight : "bold"}}>
            <a href="/" onClick={e=>{
                e.preventDefault();
                // alert("안녕");
                props.onPrint(); // 함수 부착 :  컴포넌트 별로 다른 이벤트 실행 
            }}>{props.title}</a>
        </div> 
        {/* style을 직접 줄때는 "" 안에 넣고 props로 가져올 때는 {} 별도로 안줘도 된다. */}
    </>
}

// 함수는 소문자, 컴포넌트는 첫글자 대문자로

function App(){

    return <>
        <Text title="안녕하세요" color="blue" onPrint={()=>{
            alert("넌 누구야?");
        }}></Text>   {/* 안녕하세요 출력 */}
        <Text title="반갑습니다." color="orange"onPrint={()=>{
            window.confirm("확인 or 취소"); // window 생략 불가! 붙여줘야함!
        }} ></Text>   {/* 반갑습니다. 출력 */}
        <Text title="또 만나요" color="pink" onPrint={()=>{
            prompt("숫자 입력 : "); // 값을 입력 받는 함수 
        }}></Text>   {/* 또만나요 출력 */}
        {/* <Text title= "다시 만나요" color="green"></Text>   다시만나요 출력 */}

    </>
}

export default App;