// 복습 2 : 컴포넌트/ 리스트 처리
function SubjectList(props){
    return <>
        <ol>
            {props.list.map(item =>{
                return <li key={item.subId}> {/* map()안에 return이 있어서 거기에 돌려줄 값 입력 */}
                    <a href="/" onClick={(e)=>{
                        e.preventDefault();
                        props.onText(item.subName,item.bookName, item.price);
                    }}>
                        {item.subName}
                    </a>
                </li>
            })}
        </ol>
    </>
}

function App(){
    let subjects = [
        {subId : 1, subName : "java", bookName : "재밌는 자바!", price: 20000},
        {subId : 2, subName : "html", bookName : "즐거운 HTML", price : 14000},
        {subId : 3, subName : "oracle", bookName : "놀라운 오라클!", price : 26000},
        {subId : 4, subName : "python", bookName : "그냥 파이썬", price : 18000}
    ]
    return<>
        <SubjectList list={subjects} onText={(subName, bookName, price)=>{ // 안쓰는 거라도 함수에 넣은 인자 값을 다 넣는다.
            alert(`${subName}의 책 이름은 ${bookName}입니다.`);
        }}></SubjectList> {/* ol 태그 안에 과목 이름 출력 */}
        {/* 첫번째 클릭 시-> '000과목의 책 이름은 000 입니다.' */}

        <SubjectList list={subjects} onText={(subName, bookName, price)=>{ // 순서대로 넣어야한다!
            alert(`${subName}의 책 가격은 ${price}원 입니다.`);
        }}></SubjectList> 
        {/*두번째 클릭 시-> '000과목의 책 가격은 000원 입니다.' */}
    </>
}

export default App;