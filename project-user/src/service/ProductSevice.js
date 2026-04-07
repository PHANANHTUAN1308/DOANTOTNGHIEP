import httpAxios from '../httpAxios'
function getProductAll(limit,page=1) {
    return httpAxios.get(`product_all/${limit}/${page}`);
}
function getProductSale(limit,page=1) {
    return httpAxios.get(`product_sale/${limit}/${page}`);
}
function getProductBySlug(slug) {
    return httpAxios.get(`product_detail/${slug}`);
}
function getProductBySlugPlus(slug,category_id) {
    return httpAxios.get(`product_detail_plus/${slug}/${category_id}`);
}
function getProductByCategoryId(category_id) {
    return httpAxios.get(`product_category_id/${category_id}`);
}
function getProductByCategoryIdAndLimit(category_id,limit,page=1) {
    return httpAxios.get(`product_category/${category_id}/${limit}/${page}`);
}
function getProductByBrand(brand_id,limit) {
    return httpAxios.get(`product_brand/${brand_id}/${limit}`);
}
function getAll() {
    return httpAxios.get('product/index');
}
function getById(id) {
    return httpAxios.get(`product/show/${id}`);
}
function create(product) {
    return httpAxios.post('product/store', product);
}
function getTopSelling(limit) {
    return httpAxios.get(`product/top-selling/${limit}`);
}
function update(product, id) {
    return httpAxios.post(`product/update/${id}`, product);
}
function remove(id) {
    return httpAxios.delete(`product/destroy/${id}`);
}
const productservice ={
    getProductAll:getProductAll,
    getTopSelling:getTopSelling,
    getProductSale:getProductSale,
    getProductBySlug:getProductBySlug,
    getProductByCategoryId:getProductByCategoryId,
    getProductBySlugPlus:getProductBySlugPlus,
    getProductByCategoryIdAndLimit:getProductByCategoryIdAndLimit,
    getProductByBrand:getProductByBrand,
    getAll:getAll,
    getById:getById,
    create:create,
    update:update,
    remove:remove
}
export default productservice;


