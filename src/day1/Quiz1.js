import '../App.css';

function SubjectArray(props){
    return<>
        <div>
            <ul>
                {props.list.map(item=>{ // map을 이용해서 반복 출력 & unique key 사용
                    return <li key={item.subId}> 
                    <a href='/' onClick={(e)=>{ // 클릭 함수 onClick 사용, 인자값 하나면 ()생략 가능
                        e.preventDefault();
                        props.onSubInfo(item.subName, item.bookName); // 함수에 담긴 변수 출력
                    }}> {item.subName}</a> 
                    </li>
                })}
            </ul>
        </div>
    </>
}

function App(){
    let list = [
        {subId : 1, subName : "java", bookName : "재밌는 자바!", price: 20000},
        {subId : 2, subName : "html", bookName : "즐거운 HTML", price : 14000},
        {subId : 3, subName : "oracle", bookName : "놀라운 오라클!", price : 26000},
        {subId : 4, subName : "python", bookName : "그냥 파이썬", price : 18000}
    ]
    return <>
        <SubjectArray list={list} onSubInfo={(subName, bookName)=>{
            alert(subName + "책 이름은 " + bookName + " 입니다!");
        }}></SubjectArray>
    </>
}

export default App;