import httpAxios from '../httpAxios'
function getAll() {
    return httpAxios.get('storage/index');
}
function getById(id) {
    return httpAxios.get(`storage/show/${id}`);
}
function create(storage) {
    return httpAxios.post('storage/store', storage);
}
function update(storage, id) {
    return httpAxios.post(`storage/update/${id}`, storage);
}
function remove(id) {
    return httpAxios.delete(`storage/destroy/${id}`);
}
const storageservice ={
    getAll:getAll,
    getById:getById,
    create:create,
    update:update,
    remove:remove
}
export default storageservice;


