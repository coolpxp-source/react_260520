// 복습

import { useEffect, useRef, useState } from "react"

function SubjectAdd(props){
    let subNameRef = useRef("");
    let bookNameRef = useRef("");
    let priceRef = useRef("");
    
    return <>
        <div>
            <label>과목명 : <input id="subName" ref={subNameRef}></input></label> {/* ref로 연결하는데 v-model같은 느낌인가? */}
        </div>
        <div>
            <label>책이름 : <input id="bookName" ref={bookNameRef}></input></label>
        </div>
        <div>
            <label>가격 : <input id="price" ref={priceRef}></input></label>
        </div>
        <div>
            <button onClick={()=>{
                let subject = {
                    subId : props.list.length+1,
                    subName : subNameRef.current.value,
                    bookName : bookNameRef.current.value,
                    price : priceRef.current.value
                };
                props.list.push(subject);
                props.setSubjects(props.list);
                // console.log(props.list);
            }}>추가</button>
        </div>
    </>
}

function SubjectView(props){
    return <>
        <ul>
            {props.list.map(item =>{
                return <li key={item.subId}>{item.subName} : {item.bookName}</li>
            })}
        </ul>
    </>
}

function App(){
    let [menu, setMenu] = useState("");
    let [state, setSubjects] = useState([
        {subId : 1, subName : "java", bookName : "재밌는 자바!", price: 20000},
        {subId : 2, subName : "html", bookName : "즐거운 HTML", price : 14000},
        {subId : 3, subName : "oracle", bookName : "놀라운 오라클!", price : 26000},
        {subId : 4, subName : "python", bookName : "그냥 파이썬", price : 18000}
    ]);

    return <>
    {/* 1. 최초 화면은 '과목 추가' 버튼만 출력 */}
    {/* 2. '과목 추가' 버튼 클릭시 SubjectAdd 컴포넌트 출력 */}
    {/* 3. input 3개의 값 입력받아서 '추가' 버튼 클릭 시 리스트에 추가 */}
    {/* 4. props, 컴포넌트 등 원하는 코드 모두 다 수정 가능 */}
        <button onClick={()=>{
            setMenu("ADD");
        }}>과목 추가</button>
        <button onClick={()=>{
            setMenu("VIEW");
        }}>확인</button>

        <hr></hr>
        {menu == "ADD" ? <SubjectAdd list={state} setSubjects={setSubjects}></SubjectAdd> : null} {/* add에 넘겨야한다! */}
        {menu == "VIEW" ? <SubjectView list={state}></SubjectView> : null}
    </>
}

export default App;