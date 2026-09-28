import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { apiRequest } from '../../services/api';

window.Pusher = Pusher;

window.Echo = new Echo({
    broadcaster: 'reverb',
    key: 'xwkjhttr5bg4y1im8v2l',

    wsHost: window.location.hostname,
    wsPort: 8080,
    wssPort: 8080,

    forceTLS: false,
    enabledTransports: ['ws', 'wss'],

    authorizer: (channel) => ({
        authorize: (socketId, callback) => {
            apiRequest('/broadcasting/auth', 'POST', {
                socket_id: socketId,
                channel_name: channel.name,
            }).then((data) => callback(null, data))
              .catch((error) => callback(error, null));
        },
    }),
});
