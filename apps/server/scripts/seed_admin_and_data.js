const { Client } = require('pg');
const { randomBytes, scryptSync } = require('crypto');

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  const connectionString =
    process.env.DATABASE_URL ||
    'postgresql://prism_user:PrismBazar2026Secure!@localhost:5432/prism_bazar?schema=public';

  const client = new Client({ connectionString });
  await client.connect();

  console.log('Connected to PostgreSQL successfully.');

  // 1. Ensure USER, ADMIN, SUPER_ADMIN roles exist
  const roles = ['USER', 'ADMIN', 'SUPER_ADMIN'];
  for (const roleName of roles) {
    const roleCheck = await client.query('SELECT id FROM "roles" WHERE name = $1;', [roleName]);
    if (roleCheck.rows.length === 0) {
      await client.query(
        'INSERT INTO "roles" (id, name, "createdAt") VALUES (gen_random_uuid(), $1, NOW());',
        [roleName]
      );
      console.log(`Created Role [${roleName}].`);
    } else {
      console.log(`Role [${roleName}] already exists.`);
    }
  }

  // 2. Ensure initial Admin user exists in "users" table
  const adminEmail = 'admin@prismbazar.com';
  const adminPass = 'Admin123456!';
  const hashedPassword = hashPassword(adminPass);

  const adminRoleCheck = await client.query('SELECT id FROM "roles" WHERE name = $1;', ['ADMIN']);
  const adminRoleId = adminRoleCheck.rows[0].id;

  const userCheck = await client.query('SELECT id FROM "users" WHERE email = $1;', [adminEmail]);
  let adminUserId;
  if (userCheck.rows.length === 0) {
    const userInsert = await client.query(
      `INSERT INTO "users" (id, name, email, password, "phoneNumber", "isActive", "isEmailVerified", "isVerified", "createdAt", "updatedAt")
       VALUES (gen_random_uuid(), $1, $2, $3, $4, true, true, true, NOW(), NOW()) RETURNING id;`,
      ['Prism Bazar Admin', adminEmail, hashedPassword, `admin:${adminEmail}`]
    );
    adminUserId = userInsert.rows[0].id;
    console.log(`Created Admin user [${adminEmail}] with ID:`, adminUserId);

    await client.query(
      'INSERT INTO "user_roles" (id, "userId", "roleId") VALUES (gen_random_uuid(), $1, $2);',
      [adminUserId, adminRoleId]
    );
    console.log('Linked Admin user to ADMIN role.');
  } else {
    adminUserId = userCheck.rows[0].id;
    console.log(`Admin user [${adminEmail}] already exists.`);
  }

  await client.end();
  console.log('Roles and Admin seeding completed successfully.');
}

main().catch((err) => {
  console.error('Error in seed_admin_and_data:', err);
  process.exit(1);
});
