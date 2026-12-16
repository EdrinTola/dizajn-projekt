const config = require('./common/config');
const app = require('./app');

app.listen(config.port, () => console.log(`API në http://localhost:${config.port}`));
