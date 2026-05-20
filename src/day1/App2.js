import '../App.css';

function UserList(props){
    console.log(props)
    return<>
         <table>
            <thead>
                <tr>
                    <th>아이디</th>
                    <th>이름</th>
                    <th>나이</th>
                    <th>주소</th>
                </tr>
                {props.list.map(item=>{
                    return <tr key={item.userId}>
                    <td>{item.userId}</td>
                    <td>{item.userName}</td>
                    <td>{item.age}</td>
                    <td>{item.addr}</td>
                    </tr>
                })}
            </thead>
        </table>
    </>
}


function App(){
    let list = [
        {userId : 'user01', userName : '홍길동', age : 30, addr : '인천'},
        {userId : 'user02', userName : '김철수', age : 20, addr : '서울'},
        {userId : 'user03', userName : '박영희', age : 25, addr : '제주도'}
    ]
    return <>
        <UserList list={list}></UserList>
    </>
}

export default App;