// #!/usr/bin/env node

require("dotenv").config();

const { Client } = require("pg");

const PASSWORD_1 = process.env.HASHED_PASSWORD_1;
const PASSWORD_2 = process.env.HASHED_PASSWORD_2;
const PASSWORD_3 = process.env.HASHED_PASSWORD_3;
const PASSWORD_4 = process.env.HASHED_PASSWORD_4;
const PASSWORD_5 = process.env.HASHED_PASSWORD_5;
const PASSWORD_6 = process.env.HASHED_PASSWORD_6;

const SQL = `
  TRUNCATE TABLE
    users,
    messages
  RESTART IDENTITY CASCADE;

  INSERT INTO users (first_name, last_name, username, email, password, membership_status, admin)
  VALUES
    ('Ryan', 'Hood', 'Admin', 'admin@email.com', '${PASSWORD_1}', 't', 't'),
    ('Gabriella', 'Huff', 'cameraman_sometimes', 'cameraman_sometimes@email.com', '${PASSWORD_2}', 't', 'f'),
    ('Kendall', 'Ponce', 'showdog554', 'showdog554@email.com', '${PASSWORD_3}', 't', 'f'),
    ('Lawson', 'Cummings', 'plenty_also1995', 'plenty_also1995@email.com', '${PASSWORD_4}', 't', 'f'),
    ('', '', 'here_nor_there', 'here_nor_there@email.com', '${PASSWORD_5}', 't', 'f'),
    ('Addyson', 'Flores', 'ikickedyourdog', 'ikickedyourdog@email.com', '${PASSWORD_6}', 'f', 'f');

  INSERT INTO messages (user_id, message, created_at)
    VALUES
      (1, 'just setting up my twttr', NOW()),
      (2, 'whats everyones favourite Simpsons episode?', NOW()),
      (3, 'The Monorail one lol', NOW()),
      (4, 'You Only Move Twice with Scorpio is a banger.', NOW()),
      (5, 'The one with the venus gummy de milo where Homer is accused of being a pervert.', NOW()),
      (3, 'Did anyone see the football this weekend?', NOW()),
      (2, 'No, I don''t like football', NOW()),
      (5, 'the trouble with arsenal is they always try to walk it in', NOW()),
      (3, 'going to see the new Robert Eggers film next week, wish me luck!', NOW()),
      (2, 'Gentlemen, this is democracy manifest!', NOW());
`;

async function main() {
  console.log("Seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done");
}

main();
