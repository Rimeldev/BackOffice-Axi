import ky from 'ky';

const api = ky.create({
    prefixUrl: 'https://axi.alwaysdata.net',
    headers: {
        'Content-Type': 'application/json',
    },
    hooks : {
        beforeRequest: [
            (request) => {
                // Ajouter le token d'auth si disponible
                const token = localStorage.getItem('token');
                if (token) {
                    request.headers.set('Authorization', `Bearer ${token}`);
                }
            }
        ]
    }
});
export default api;