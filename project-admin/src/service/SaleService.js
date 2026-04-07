import httpAxios from '../httpAxios'

function create(product) {
    return httpAxios.post('product-sales/store', product);
}
function getAll() {
    return httpAxios.get('product-sales/index');
}
function stopsale(id) {
    return httpAxios.post(`product-sales/stopsale/${id}`);
}
function update(product, id) {
    return httpAxios.post(`product-sales/update/${id}`, product);
}

function remove(id) {
    return httpAxios.delete(`product-sales/destroy/${id}`);
}

const saleservice ={
    getAll:getAll,
    create:create,
    update:update,
    remove:remove,
    stopsale:stopsale
    
}
export default saleservice;


