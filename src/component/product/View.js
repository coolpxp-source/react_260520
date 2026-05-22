import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// 1. 상세 정보를 깔끔하게 그려주는 자식 컴포넌트 (ProductDetail)
// props 대신 { data } 형태로 받아오면 쓰기 훨씬 편합니다! (상세보기는 목록이 아니므로 한 개의 객체 데이터입니다)
function ProductDetail(props) {
    
    // 부모가 data={productInfo} 로 보냈으므로, props.data 안에 상품 정보가 들어있습니다.
    if (!props.data) {
        return <p style={{ textAlign: "center" }}>상품 정보를 불러오는 중입니다...</p>;
    }

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>제품번호</th>
                        <th>제품명</th>
                        <th>브랜드</th>
                        <th>가격</th>
                        <th>설명</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        {/* props.data를 거쳐서 각 데이터에 접근합니다! */}
                        <td>{props.data.PRODUCT_ID}</td>
                        <td>{props.data.PRODUCT_NAME}</td>
                        <td>{props.data.BRAND}</td>
                        <td>{props.data.PRICE}</td>
                        <td>{props.data.DESCRIPTION}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}

// 2. 서버에서 데이터를 받아오고 화면의 흐름을 제어하는 부모 컴포넌트 (ProductView)
function ProductView() {
    // 주소창(URL)에서 넘어온 상품 아이디 추출 (예: /product/view/5 -> 5 추출)
    let { productId } = useParams(); 
    // 서버에서 받아온 '단 한 개의 상품 상세 정보'를 저장할 State (초기값은 null)
    let [productInfo, setProductInfo] = useState(null);
    useEffect(() => {
        // fetch 주소 뒤에 item.PRODUCT_ID 대신, 위에서 꺼낸 productId를 사용합니다!
        fetch("http://localhost:3010/product/" + productId)
        .then(res => {
            if (!res.ok) throw new Error("404 혹은 서버 에러 발생");
            return res.json();
        })
        .then(data => {
            console.log("서버에서 받은 데이터:", data);
            if (data && data.info) {
                setProductInfo(data.info);
            }
        })
        .catch(err => console.error("상세보기 에러:", err));
    }, [productId]); // productId가 변경될 때마다 데이터를 새로 가져옵니다.
    
    return (
        <>
            <h2>제품 상세 보기</h2>
            <hr />
            {/* 자식 컴포넌트에게 서버에서 받아온 productInfo 데이터를 배달합니다. */}
            <ProductDetail data={productInfo} />
        </>
    );
}

export default ProductView;