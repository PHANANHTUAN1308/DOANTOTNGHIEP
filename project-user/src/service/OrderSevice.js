import httpAxios from '../httpAxios'
function getAll() {
    return httpAxios.get('order/index');
}
function getById(id) {
    return httpAxios.get(`order/show/${id}`);
}
function getByUserId(user_id) {
    return httpAxios.get(`order/show_order/${user_id}`);
}
function getByOrder(user_id) {
    return httpAxios.get(`order/get_user_id/${user_id}`);
}
function create(order) {
    return httpAxios.post('order/store', order);
}
function update(order, id) {
    return httpAxios.post(`order/update/${id}`, order);
}
function remove(id) {
    return httpAxios.delete(`order/destroy/${id}`);
}
function checkout(info) {
    return httpAxios.post('online-checkout', info);
}
const orderservice = {
    getAll: getAll,
    getByUserId:getByUserId,
    getByOrder:getByOrder,
    checkout:checkout,
    getById: getById,
    create: create,
    update: update,
    remove: remove
}
export default orderservice;


