import {Pool} from 'pg';
const pool = new Pool({
    host: 'db',
    port: 5432,
    user: 'guest',
    max: 20
})

export { pool }