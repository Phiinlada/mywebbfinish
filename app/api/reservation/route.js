import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'gateway01.ap-southeast-1.prod.aws.tidbcloud.com',
  port: 4000,
  user: '4GTkCcES5W8P9Kk.root',
  password: '1JSBaEBQjCpqqUtg',
  database: 'test',
  ssl: {
    rejectUnauthorized: true,
  },
};

// POST
export async function POST(req) {
  const { name, people, date, phone } = await req.json();

  try {
    const connection = await mysql.createConnection(dbConfig);

    await connection.execute(
      'INSERT INTO reservations (name, people, date, phone) VALUES (?, ?, ?, ?)',
      [name, people, date, phone]
    );

    await connection.end();

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// GET
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);

    const [rows] = await connection.execute('SELECT name FROM reservations');

    await connection.end();

    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
