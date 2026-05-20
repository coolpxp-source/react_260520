import '../App.css';

function Head(props){
 return<>
    <div>
        <a id="1234" href='/' onClick={(e)=>{
            e.preventDefault();
            alert("쿨쿨"); // 이벤트를 발생 시킨 태그를 의미 => a태그
            props.onOutputText();
        }}>{props.title}</a>
    </div>
 </>
}


function App(){
    return <>
        <Head title="헤더!" onOutputText={()=>{
            alert("첫번째 헤더를 누르셨어요");
        }}></Head>
        {/* 함수의 의미로 on을 붙인다. */}
        <Head title="오후시간" onOutputText={()=>{
            console.log("4시간 남았어요");
        }}></Head>
        <Head title="잠와요" onOutputText={()=>{
            let result = window.confirm("확인 or 취소");
            if(result){
                alert("확인")
            }else{
                alert("취소")
            }
            // 리액트에서 confirm은 window가 생략이 안됨.
        }}></Head>
    </>
}

export default App;