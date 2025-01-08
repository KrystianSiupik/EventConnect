import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://localhost:7127/api/', // Adres Twojego backendu
});


axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('authToken');
        const refreshToken = localStorage.getItem('refreshToken');

        if (accessToken) {
            config.headers['Authorization'] = `Bearer ${accessToken}`;
        }

        if (refreshToken) {
            config.headers['Refresh-Token'] = refreshToken;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => {
        const newAccessToken = response.headers.authorization?.split(' ')[1]; // Usuwamy "Bearer"
        console.log(response);
        console.log(newAccessToken);
        //console.log(response.headers)
        //const siema = response.headers.get();
        //console.log('New Access Token:', siema);

        if (newAccessToken) {
            localStorage.setItem('authToken', newAccessToken);
            axiosInstance.defaults.headers['Authorization'] = `Bearer ${newAccessToken}`;
            console.log("Set Authorization header: ", axiosInstance.defaults.headers['Authorization']);
        }

        return response;
    },
    (error) => Promise.reject(error)
);


export default axiosInstance;
