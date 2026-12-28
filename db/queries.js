// db/queries.js

// Imports
const pool = require("./pool");

async function getAllMessages() {
    const { rows } = await pool.query(`
        SELECT messages.id, first_name, last_name, username, message, created_at
        FROM messages
        JOIN users ON messages.user_id = users.id
        ORDER BY created_at DESC, messages.id DESC
        `);
    return rows;
};

// Insertion queries
async function insertUser(firstName, lastName, username, email, password) {
    await pool.query(`
        INSERT INTO users (first_name, last_name, username, email, password)
        VALUES (
            $1,
            $2,
            $3,
            $4,
            $5
        )
    `, [firstName, lastName, username, email, password]);
};

async function insertMessage(id, message) {
    await pool.query(`
        INSERT INTO messages (user_id, message)
        VALUES (
            $1,
            $2
        )
    `, [id, message])
};

// Deletion queries
async function deleteMessage(id) {
    await pool.query(`
        DELETE FROM messages
        WHERE id = $1
    `, [id])
}

// Validation queries
async function getUsername(username) {
    const { rows } = await pool.query(`
        SELECT username
        FROM users 
        WHERE LOWER(username) = LOWER($1)
        `, [username]);
    return rows[0];
};

async function getEmail(email) {
    const { rows } = await pool.query(`
        SELECT email 
        FROM users 
        WHERE LOWER(email) = LOWER($1)
        `, [email]);
    return rows[0];
};

// Authentication queries
async function getUserForLogin(username) {
    const { rows } = await pool.query(`
        SELECT id, username, password
        FROM users
        WHERE LOWER(username) = LOWER($1)
        `, [username]);
    return rows[0];
};

async function getUserForDeserialize(id) {
    const { rows } = await pool.query(`
        SELECT id, username, membership_status, admin
        FROM users
        WHERE id = $1
        `, [id]);
    return rows[0];
};

async function joinUser(id) {
    await pool.query(`
        UPDATE users
        SET membership_status = TRUE
        WHERE id = $1
    `, [id])
};

async function setUserToAdmin(id) {
    await pool.query(`
        UPDATE users
        SET admin = TRUE
        WHERE id = $1
    `, [id])
}

module.exports = {
    getAllMessages,
    insertUser,
    insertMessage,
    deleteMessage,
    getUsername,
    getEmail,
    getUserForLogin,
    getUserForDeserialize,
    joinUser,
    setUserToAdmin,
}