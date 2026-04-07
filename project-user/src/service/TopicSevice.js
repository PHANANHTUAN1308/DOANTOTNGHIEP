import httpAxios from '../httpAxios'
function getAll() {
    return httpAxios.get('topic/index');
}
function getTopicBySlug(slug) {
    return httpAxios.get(`topic_detail/${slug}`);
}
function getById(id) {
    return httpAxios.get(`topic/show/${id}`);
}
function getLimit(limit) {
    return httpAxios.get(`topiclimit/${limit}`);
}
function create(topic) {
    return httpAxios.post('topic/store', topic);
}
function update(topic, id) {
    return httpAxios.post(`topic/update/${id}`, topic);
}
function remove(id) {
    return httpAxios.delete(`topic/destroy/${id}`);
}
const topicservice = {
    getAll: getAll,
    getById: getById,
    getTopicBySlug:getTopicBySlug,
    create: create,
    getLimit:getLimit,
    update: update,
    remove: remove
}
export default topicservice;


