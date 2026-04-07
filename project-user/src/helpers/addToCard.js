import cartservice from "../service/CartService"

export const addToCart = async (product, quantity) => {
    var product1 = new FormData();
    product1.append("product_id", product.id);
    product1.append("user_id", 1);
    product1.append("quantity", quantity);

    await cartservice.create(product1).then((res) => {
        if (res.data.success === true) {
            alert("Thêm vào giỏ hàng thành công!");
          } else {
            alert("Thất bại");
        }
    })
}