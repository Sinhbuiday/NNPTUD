// Test script - chạy bằng: node test-api.js
const http = require('http');

const baseURL = 'http://localhost:3000/api';

// Helper function để gửi request
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseURL);
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        console.log(`\n📤 ${method} ${path}`);
        console.log(`📊 Status: ${res.statusCode}`);
        try {
          console.log('📋 Response:', JSON.parse(body));
        } catch {
          console.log('📋 Response:', body);
        }
        resolve({ status: res.statusCode, body });
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

// Test các endpoints
async function runTests() {
  console.log('🧪 ============ TESTING API ============');

  try {
    // 1. Tạo Role
    console.log('\n\n1️⃣ CREATE ROLE');
    const roleResp = await makeRequest('POST', '/api/roles', {
      name: 'Admin',
      description: 'Administrator role'
    });
    const roleId = JSON.parse(roleResp.body).data?._id;

    // 2. Get all roles
    console.log('\n2️⃣ GET ALL ROLES');
    await makeRequest('GET', '/api/roles');

    // 3. Tạo User
    console.log('\n3️⃣ CREATE USER');
    const userResp = await makeRequest('POST', '/api/users', {
      username: 'john_doe',
      password: 'password123',
      email: 'john@example.com',
      fullName: 'John Doe',
      role: roleId
    });
    const userId = JSON.parse(userResp.body).data?._id;

    // 4. Get all users
    console.log('\n4️⃣ GET ALL USERS');
    await makeRequest('GET', '/api/users');

    // 5. Get user by ID
    console.log('\n5️⃣ GET USER BY ID');
    await makeRequest('GET', `/api/users/${userId}`);

    // 6. Query users by username
    console.log('\n6️⃣ SEARCH USERS BY USERNAME');
    await makeRequest('GET', '/api/users?username=john');

    // 7. Enable user
    console.log('\n7️⃣ ENABLE USER');
    await makeRequest('POST', '/api/users/enable', {
      email: 'john@example.com',
      username: 'john_doe'
    });

    // 8. Disable user
    console.log('\n8️⃣ DISABLE USER');
    await makeRequest('POST', '/api/users/disable', {
      email: 'john@example.com',
      username: 'john_doe'
    });

    // 9. Get users by role
    console.log('\n9️⃣ GET USERS BY ROLE ID');
    await makeRequest('GET', `/api/roles/${roleId}/users`);

    // 10. Update user
    console.log('\n🔟 UPDATE USER');
    await makeRequest('PUT', `/api/users/${userId}`, {
      fullName: 'John Updated',
      status: true
    });

    // 11. Delete user (soft delete)
    console.log('\n1️⃣1️⃣ DELETE USER (SOFT DELETE)');
    await makeRequest('DELETE', `/api/users/${userId}`);

    console.log('\n\n✅ ============ ALL TESTS COMPLETED ============');
  } catch (error) {
    console.error('❌ Test error:', error.message);
  }
}

runTests();
