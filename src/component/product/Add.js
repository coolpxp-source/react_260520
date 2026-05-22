import { useRef } from "react";

function ProductAdd() {
    const id = useRef("");
    const name = useRef("");
    const brand = useRef("");
    const price = useRef("");
    const desc = useRef("");

    const handleAddProduct = () => {
        // 입력값이 비어있는지 간단한 유효성 검사
        if (!id.current.value || !name.current.value) {
            alert("번호와 제품명은 필수 입력 항목입니다.");
            return;
        }

        const product = {
            id: id.current.value,
            name: name.current.value,
            brand: brand.current.value,
            price: price.current.value,
            desc: desc.current.value,
        };

        // 오타 수정: http// -> http://
        fetch("http://localhost:3010/product", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        })
        .then(res => {
            if (!res.ok) {
                throw new Error("서버 응답 실패");
            }
            return res.json();
        })
        .then(data => {
            alert("저장됨");
            
            // 등록 성공 후 입력창 비워주기 (선택 사항)
            id.current.value = "";
            name.current.value = "";
            brand.current.value = "";
            price.current.value = "";
            desc.current.value = "";
        })
        .catch(err => {
            console.error("에러 발생:", err);
            alert("저장 중 오류가 발생했습니다.");
        });
    };

    return (
        <>        
            <div>번호 : <input ref={id}></input></div>
            <div>제품 : <input ref={name}></input></div>
            <div>브랜드 : <input ref={brand}></input></div>
            <div>가격 : <input ref={price}></input></div>
            <div>설명 : <input ref={desc}></input></div>
            <div>
                <button onClick={handleAddProduct}>등록</button>
            </div>
        </>
    );
}

export default ProductAdd;