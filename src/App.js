import './App.css';
import Header from './component/Header';
import Main from './component/Main';
import Footer from './component/Footer';
// js는 확장자 생략이 가능

// 실습 1 컴포넌트
function Lesson1(){
  return <>
    <Header title="헤더!" sub-title="서브타이틀!"></Header>
    <Header title="ㅎㅎㅎㅎㅎ"></Header>
    <Header title="신기하당 ㅎㅎ"></Header>
    <Main></Main>
    <Footer title="푸터입니당!"></Footer>
  </>
}

// 실습 2 반복문
function Lesson2(){
  let numList = [1,3,5,2];
  let userList = [
    {userId : 'user01', userName : '홍길동', age : 30, addr : '인천'},
    {userId : 'user02', userName : '김철수', age : 20, addr : '서울'},
    {userId : 'user03', userName : '박영희', age : 25, addr : '제주도'}
  ]
  let list = [];
  for (let i=0; i<userList.length; i++){
    // key : unique한 값을 넣는다.
    list.push(<li key={userList[i].userId}>{userList[i].userName}</li>);
  }
  let newList = userList.map(item=>{
    return <li key={item.userId}>{item.userName}</li>
  })
  console.log(newList);

  return <>    
    {/* <Lesson1></Lesson1> */}
    <ol>
      {newList}
    </ol>
    <ol>
      {userList.map(item=>{ // 안에서 바로 반복문
        return <li key={item.userId}>{item.userName}</li>
      })}
    </ol>
  </>
  ;
}

// 컴포넌트 부착
function App() {
  let userList = [
    {userId : 'user01', userName : '홍길동', age : 30, addr : '인천'},
    {userId : 'user02', userName : '김철수', age : 20, addr : '서울'},
    {userId : 'user03', userName : '박영희', age : 25, addr : '제주도'}
  ]
  return <>
  {/* <Lesson1></Lesson1>
  <Lesson2></Lesson2> */}

  <table>
    <tr>
      <td>아이디</td>
      <td>이름</td>
      <td>나이</td>
      <td>주소</td>
    </tr>
      {userList.map(item=>{
        return <tr key={item.userId}>
          <td>{item.userId}</td>
          <td>{item.userName}</td>
          <td>{item.age}</td>
          <td>{item.addr}</td>
        </tr>
      })}
  </table>

  </>
}

export default App;
