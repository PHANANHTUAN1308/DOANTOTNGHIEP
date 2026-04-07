import httpAxios from '../httpAxios'
function getAll() {
    return httpAxios.get('banner/index');
}
const brandservice ={
    getAll:getAll,
}
export default brandservice;