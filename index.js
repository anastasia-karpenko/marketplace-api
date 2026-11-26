import app from './app.js';
import 'dotenv/config'

let port = process.env.PORT || 3000

app.listen(port, '0.0.0.0', () => {
    console.log('Сервер запущен...');
});