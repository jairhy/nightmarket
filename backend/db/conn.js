const { Sequelize } = require('sequelize')
require('dotenv').config()

const host = process.env.DB_HOST || process.env.MYSQLHOST || 'localhost'
const isLoopbackHost = ['localhost', '127.0.0.1', '::1'].includes(host.toLowerCase())
const password = process.env.DB_PASS !== undefined
    ? process.env.DB_PASS
    : process.env.MYSQLPASSWORD || ''

const db = new Sequelize(
    process.env.DB_NAME || process.env.MYSQLDATABASE || 'dc_pecas',
    process.env.DB_USER || process.env.MYSQLUSER || 'root',
    password,
    {
        dialect: 'mysql',
        host,
        port: process.env.DB_PORT || process.env.MYSQLPORT || 3306,
        // MySQL 8 local accounts may require RSA key retrieval for caching_sha2_password.
        // Keep this disabled for remote database hosts, where TLS or a trusted key is required.
        dialectOptions: {
            allowPublicKeyRetrieval: isLoopbackHost
        },
        logging: false
    }
)

module.exports = db
