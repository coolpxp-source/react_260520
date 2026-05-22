import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

function ProductEdit(){
    let { productId } = useParams(); 
    const id = useRef("");
    const name = useRef("");
    const brand = useRef("");
    const price = useRef("");
    const desc = useRef("");
    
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
                    id.current.value = data.info.PRODUCT_ID;
                    name.current.value = data.info.PRODUCT_NAME;
                    brand.current.value = data.info.BRAND;
                    price.current.value = data.info.PRICE;
                    desc.current.value = data.info.DESCRIPTION;
                }
            })
            .catch(err => console.error("상세보기 에러:", err));
        }, [productId]); // productId가 변경될 때마다 데이터를 새로 가져옵니다.
    return <>
        <div>번호 : <input ref={id}></input></div>
        <div>제품 : <input ref={name}></input></div>
        <div>브랜드 : <input ref={brand}></input></div>
        <div>가격 : <input ref={price}></input></div>
        <div>설명 : <input ref={desc}></input></div>
    </>

}
export default ProductEdit;