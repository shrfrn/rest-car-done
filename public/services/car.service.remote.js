const BASE_URL = '/api/car'
const PAGE_SIZE = 3

export const carService = {
    query,
    get,
    remove,
    save,
    getEmptyCar,
    getDefaultFilter,
}

function query(filterBy = {}) {
    return axios.get(BASE_URL, { params: filterBy })
        .then(res => res.data)
}

function get(carId) {
    return axios.get(BASE_URL + '/' + carId)
        .then(res => res.data)
}

function remove(carId) {
    return axios.delete(BASE_URL + '/' + carId)
}

function save(car) {
    const method = car._id ? 'put' : 'post'

    return axios[method](BASE_URL + `/${car._id || ''}`, car)
        .then(res => res.data)
}

function getEmptyCar(vendor = '', speed = '') {
    return { vendor, speed }
}

function getDefaultFilter() {
    return { txt: '', minSpeed: '', pageIdx: 0, paginationOn: true }
}