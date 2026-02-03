import axios from 'axios'
import myAxios from '@/utils/myAxios'


export const getDemoAPI = (data) => {
    return myAxios({
        method: 'POST',
        url: '/api/demo',
        data
    })
}

export const getDemosAPI = (data) => {
    return axios.post('https://api.demo/demo', data, {
        headers: {}
    })
}
