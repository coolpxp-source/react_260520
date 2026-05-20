import { useState } from 'react';
import '../App.css';
// 1.최초 화면은 버튼 외 아무것도 없는 화면
// 2. 유저목록 버튼 클릭 시
// ->UserList라는 컴포넌트 호출 ->유저 이름을 ul 태그 형태로 출력
// 3.과목 목록 버튼 클릭 시
// ->SubjectList 컴포넌트 호출 -> 과목 목록을 테이블 형태로 출력
// 4. 2,3번은 중복해서 출력하지
// 5. 초기화 버튼 클릭 시 모든 컴포넌트 화면에서 지우기 1번 화면

function UserList(props){
    return <>
        <ul>
            {props.users.map(item=>{
                return <li key={item.userId}>{item.userName}
                </li>
            })}
        </ul>
    </>
}

function SubjectList(props){
    return<>
        <table>
            <thead>
                <tr>
                    <th>과목번호</th>
                    <th>과목명</th>
                    <th>책이름</th>
                    <th>가격</th>
                </tr>
                {props.subjects.map(item=>{
                    return <tr key={item.subId}>
                    <td>{item.subId}</td>
                    <td>{item.subName}</td>
                    <td>{item.bookName}</td>
                    <td>{item.price}</td>
                    </tr>
                })}
            </thead>
        </table>
    </>
}

function App(){
    let [toggle1, setUserToggle] = useState(false);
    let [toggle2, setSubjectToggle] = useState(false);
    let users = [
        {userId : 'user01', userName : '홍길동', age : 30, addr : '인천'},
        {userId : 'user02', userName : '김철수', age : 20, addr : '서울'},
        {userId : 'user03', userName : '박영희', age : 25, addr : '제주도'}
    ]
    let subjects = [
        {subId : 1, subName : "java", bookName : "재밌는 자바!", price: 20000},
        {subId : 2, subName : "html", bookName : "즐거운 HTML", price : 14000},
        {subId : 3, subName : "oracle", bookName : "놀라운 오라클!", price : 26000},
        {subId : 4, subName : "python", bookName : "그냥 파이썬", price : 18000}
    ]
    return <><div>
            <button onClick={()=>{
                setUserToggle(!toggle1);
                setSubjectToggle(false);
            }}>유저 목록</button>

            <button onClick={()=>{
                setSubjectToggle(!toggle2);
                setUserToggle(false);
            }}>과목 목록</button>
            <button onClick={()=>{
                setUserToggle(false);
                setSubjectToggle(false);
            }}>초기화</button>
        </div>
        <hr></hr>
        <div>
            {toggle1 ? <UserList users ={users}></UserList> : ""}
            {toggle2 ? <SubjectList subjects ={subjects}></SubjectList> : ""}
        </div>
    </>
}
export default App;