import httpAxios from '../httpAxios'
function getAll() {
    return httpAxios.get('cart/index');
}
function getById(id) {
    return httpAxios.get(`cart/show/${id}`);
}
function create(cart) {
    return httpAxios.post('cart/store', cart);
}
function update(cart, id) {
    return httpAxios.post(`cart/update/${id}`, cart);
}
function remove(id) {
    return httpAxios.delete(`cart/destroy/${id}`);
}
const cartservice = {
    getAll: getAll,
    getById: getById,
    create: create,
    update: update,
    remove: remove
}
export default cartservice;
