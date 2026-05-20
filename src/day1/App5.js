import { useState } from "react";

function Test(props){
    return <>
        <h3>{props.contents}</h3>
    </>
}

function App(){
    let [toggle, setToggle] = useState(true);
    return<>
    {/* if문 쓰려면 return 밖에서, 안에서 {}로 쓰려면 삼항연산자. */}
        <div style={{color : toggle ? "blue" : "red"  ,fontWeight:"bold"}}>{toggle ? "자바" : "오라클"}</div> 
        <button onClick={()=>{
            setToggle(!toggle);

        }}>클릭하세요</button>
        <hr></hr>
        <div>
            {toggle ? 
                <Test contents="자바"></Test> : 
                <Test contents="오라클"></Test> 
            }
        </div>
    </>
}

export default App;