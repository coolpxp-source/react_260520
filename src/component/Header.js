// 컴포넌트를 만들 때 첫글자는 대문자로 해야한다! 소문자로 쓰면 함수로 인식함.
function Header(props){
  // return에서 첫줄에 태그로 시작해야됨!
  console.log(props)
  return <>
    <h2> 
      {props.title}
    </h2>
  </>
}

export default Header;