import httpAxios from '../httpAxios';

export async function register(data) {
    const response = await httpAxios.post('register', data);
    return response;
}
export function login(data) {
    return httpAxios.post('login', data);
}
function getAll() {
    return httpAxios.get('users/index');
}
function getById(id) {
    return httpAxios.get(`users/show/${id}`);
}
function update(users, id) {
    return httpAxios.post(`users/update/${id}`, users);
}
function remove(id) {
    return httpAxios.delete(`users/destroy/${id}`);
}

export function logout(token) {
    return httpAxios.post('logout', {}, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
}
export function getProfile(token) {
    return httpAxios.get('get_profile', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
}
export async function verifyEmail(code) {
    return await httpAxios.get(`verify-email/${code}`);
}

const auth = {
    register: register,
    login: login,
    logout: logout,
    getById: getById,
    update: update,
    remove: remove,
    getProfile: getProfile,
    getAll: getAll,
    verifyEmail: verifyEmail
};

export default auth;
