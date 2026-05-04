// Comprehensive API Test Suite for EnergyDrop
const API_BASE = 'http://127.0.0.1:5003/api';

const testResults = {
    passed: 0,
    failed: 0,
    tests: []
};

function logTest(name, passed, message = '') {
    if (passed) {
        testResults.passed++;
        testResults.tests.push({ name, passed: true, message });
        console.log(`✓ ${name}`);
    } else {
        testResults.failed++;
        testResults.tests.push({ name, passed: false, message });
        console.log(`✗ ${name}: ${message}`);
    }
}

async function makeRequest(url, options = {}) {
    try {
        const res = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        const data = await res.json();
        return { status: res.status, data, ok: res.ok };
    } catch (err) {
        return { error: err.message, ok: false };
    }
}

async function testServerStatus() {
    console.log('\n=== Testing Server Status ===');
    const res = await makeRequest(`${API_BASE.replace('/api', '')}/api/users`);
    if (res.ok || res.status === 401) {
        logTest('Server is running', true, `Status: ${res.status}`);
        return true;
    }
    logTest('Server is running', false, res.error || 'Server not responding');
    return false;
}

async function testAdminLogin() {
    console.log('\n=== Testing Admin Login ===');
    const res = await makeRequest(`${API_BASE}/auth/login`, {
        method: 'POST',
        body: JSON.stringify({
            username: 'admin114',
            password: 'younis&mohammed04'
        })
    });

    if (res.ok && res.data.success && res.data.user.role === 'admin') {
        logTest('Admin Login', true, 'Login successful');
        return res.data.token;
    }
    logTest('Admin Login', false, res.data.message || 'Failed');
    return null;
}

async function testAdminStats(adminToken) {
    console.log('\n=== Testing Admin Stats ===');
    const res = await makeRequest(`${API_BASE}/admin/stats`, {
        headers: { Authorization: `Bearer ${adminToken}` }
    });

    // Stats endpoint returns data directly, not wrapped in success
    if (res.ok && (res.data.totalUsers !== undefined || res.data.totalOrders !== undefined)) {
        logTest('Admin Stats', true, `Users: ${res.data.totalUsers}, Orders: ${res.data.totalOrders}, Vendors: ${res.data.totalVendors}`);
        return res.data;
    }
    logTest('Admin Stats', false, 'Failed to get stats');
    return null;
}

async function testGetUsers(adminToken) {
    console.log('\n=== Testing Get Users ===');
    const res = await makeRequest(`${API_BASE}/admin/users`, {
        headers: { Authorization: `Bearer ${adminToken}` }
    });

    if (res.ok) {
        const users = Array.isArray(res.data) ? res.data : res.data.users || [];
        logTest('Get Users', true, `Found ${users.length} users`);
        return users;
    }
    logTest('Get Users', false, res.data.message || 'Failed');
    return [];
}

async function testAdminGetVendors(adminToken) {
    console.log('\n=== Testing Admin Get Vendors ===');
    const res = await makeRequest(`${API_BASE}/admin/vendors`, {
        headers: { Authorization: `Bearer ${adminToken}` }
    });

    if (res.ok) {
        const vendors = res.data.vendors || res.data;
        logTest('Admin Get Vendors', true, `Found ${vendors.length} vendors`);
        return vendors;
    }
    logTest('Admin Get Vendors', false, res.data.message || 'Failed');
    return [];
}

async function testVendorRegistration(adminToken) {
    console.log('\n=== Testing Vendor Registration ===');
    const timestamp = Date.now();
    const vendorData = {
        username: `vendor${timestamp}`,
        companyName: `Test Company ${timestamp}`,
        email: `vendor${timestamp}@example.com`,
        phoneNumber: `0555${timestamp.toString().slice(-6)}`,
        serviceType: 'غاز',
        vehicleType: 'tanker',
        area: 'الرياض',
        password: 'vendorpass123'
    };

    const res = await makeRequest(`${API_BASE}/vendor/register`, {
        method: 'POST',
        body: JSON.stringify(vendorData)
    });

    if (res.ok && res.data.success) {
        logTest('Vendor Registration', true, 'Vendor registered successfully');
        return { vendorData, vendorId: res.data.vendor?.id };
    }
    logTest('Vendor Registration', false, res.data.message || res.error || 'Failed');
    return null;
}

async function testAdminVerifyVendor(adminToken, vendorId, isVerified) {
    console.log(`\n=== Testing Admin Verify Vendor (${isVerified}) ===`);
    const res = await makeRequest(`${API_BASE}/admin/verify-vendor/${vendorId}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ isVerified })
    });

    if (res.ok && res.data.success) {
        logTest(`Admin Verify Vendor (${isVerified})`, true, 'Verification updated');
        return true;
    }
    logTest(`Admin Verify Vendor (${isVerified})`, false, res.data.message || 'Failed');
    return false;
}

async function testVendorLogin(vendorData) {
    console.log('\n=== Testing Vendor Login ===');
    const res = await makeRequest(`${API_BASE}/vendor/login`, {
        method: 'POST',
        body: JSON.stringify({
            email: vendorData.email,
            password: vendorData.password
        })
    });

    if (res.ok && res.data.success) {
        logTest('Vendor Login', true, 'Login successful');
        return res.data.token;
    }
    logTest('Vendor Login', false, res.data.message || 'Failed - may need vendor verification');
    return null;
}

async function testVendorProfile(vendorToken) {
    console.log('\n=== Testing Vendor Profile ===');
    const res = await makeRequest(`${API_BASE}/vendor/profile`, {
        headers: { Authorization: `Bearer ${vendorToken}` }
    });

    if (res.ok && res.data.success) {
        logTest('Vendor Profile', true, 'Profile fetched successfully');
        return true;
    }
    logTest('Vendor Profile', false, res.data.message || 'Failed');
    return false;
}

async function testVendorOrders(vendorToken) {
    console.log('\n=== Testing Vendor Orders ===');
    const res = await makeRequest(`${API_BASE}/vendor/orders`, {
        headers: { Authorization: `Bearer ${vendorToken}` }
    });

    if (res.ok && res.data.success) {
        logTest('Vendor Orders', true, `Found ${res.data.orders?.length || 0} orders`);
        return true;
    }
    logTest('Vendor Orders', false, res.data.message || 'Failed');
    return false;
}

async function testCreateOrder() {
    console.log('\n=== Testing Create Order ===');
    const orderData = {
        customerName: 'Test Customer',
        phoneNumber: '0555123456',
        serviceType: 'غاز',
        subtype: 'صغير',
        quantity: 2,
        address: 'الرياض، حي النرجس',
        status: 'جديد'
    };

    const res = await makeRequest(`${API_BASE}/orders`, {
        method: 'POST',
        body: JSON.stringify(orderData)
    });

    if (res.ok && res.data.success) {
        logTest('Create Order', true, 'Order created successfully');
        return true;
    }
    logTest('Create Order', false, res.data.message || 'Failed');
    return false;
}

async function testGetOrders() {
    console.log('\n=== Testing Get Orders ===');
    const res = await makeRequest(`${API_BASE}/orders`);

    if (res.ok) {
        const orders = Array.isArray(res.data) ? res.data : res.data.orders || [];
        logTest('Get Orders', true, `Found ${orders.length} orders`);
        return orders;
    }
    logTest('Get Orders', false, 'Failed to fetch orders');
    return [];
}

async function testForgotPassword() {
    console.log('\n=== Testing Forgot Password ===');
    const res = await makeRequest(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        body: JSON.stringify({
            email: 'admin@energydrop.com',
            method: 'email'
        })
    });

    if (res.ok && res.data.success) {
        logTest('Forgot Password', true, 'OTP sent successfully');
        return true;
    }
    logTest('Forgot Password', false, res.data.message || 'Email may not exist');
    return false;
}

async function testGetPublicVendors() {
    console.log('\n=== Testing Public Get Vendors ===');
    const res = await makeRequest(`${API_BASE}/vendors`);

    if (res.ok) {
        const vendors = Array.isArray(res.data) ? res.data : res.data.vendors || [];
        logTest('Public Get Vendors', true, `Found ${vendors.length} verified vendors`);
        return vendors;
    }
    logTest('Public Get Vendors', false, 'Failed');
    return [];
}

async function testOrderStatusUpdate(adminToken) {
    console.log('\n=== Testing Order Status Update ===');
    
    // First get an order
    const ordersRes = await makeRequest(`${API_BASE}/orders`);
    const orders = Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data.orders || [];
    
    if (orders.length === 0) {
        logTest('Order Status Update', false, 'No orders to update');
        return false;
    }
    
    const orderId = orders[0]._id;
    const res = await makeRequest(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ status: 'مكتمل' })
    });

    if (res.ok && res.data.success) {
        logTest('Order Status Update', true, 'Order status updated');
        return true;
    }
    logTest('Order Status Update', false, res.data.message || 'Failed');
    return false;
}

async function runAllTests() {
    console.log('========================================');
    console.log('EnergyDrop - Comprehensive API Test Suite');
    console.log('========================================');

    // Test 1: Server Status
    const serverRunning = await testServerStatus();
    if (!serverRunning) {
        console.log('\n⚠ Server is not running. Please start the server first.');
        console.log('Run: node backend/server.js');
        return;
    }

    // Test 2: Admin Login
    const adminToken = await testAdminLogin();
    if (!adminToken) {
        console.log('\n⚠ Admin login failed. Some tests will be skipped.');
    }

    // Test 3: Admin Stats
    if (adminToken) {
        await testAdminStats(adminToken);
    }

    // Test 4: Get Users
    if (adminToken) {
        await testGetUsers(adminToken);
    }

    // Test 5: Get Vendors
    if (adminToken) {
        await testAdminGetVendors(adminToken);
    }

    // Test 6: Vendor Registration
    const newVendor = await testVendorRegistration(adminToken);

    // Test 7: Verify vendor
    if (adminToken && newVendor) {
        const allVendors = await testAdminGetVendors(adminToken);
        if (allVendors.length > 0) {
            const pendingVendor = allVendors.find(v => v.email === newVendor.vendorData.email);
            if (pendingVendor) {
                await testAdminVerifyVendor(adminToken, pendingVendor._id, true);
            }
        }
    }

    // Test 8: Vendor Login
    let vendorToken = null;
    if (newVendor) {
        vendorToken = await testVendorLogin(newVendor.vendorData);
    }

    // Test 9: Vendor Profile
    if (vendorToken) {
        await testVendorProfile(vendorToken);
    }

    // Test 10: Vendor Orders
    if (vendorToken) {
        await testVendorOrders(vendorToken);
    }

    // Test 11: Public Vendors
    await testGetPublicVendors();

    // Test 12: Create Order
    await testCreateOrder();

    // Test 13: Get Orders
    await testGetOrders();

    // Test 14: Update Order Status
    if (adminToken) {
        await testOrderStatusUpdate(adminToken);
    }

    // Test 15: Forgot Password
    await testForgotPassword();

    // Print Summary
    console.log('\n========================================');
    console.log('Test Summary');
    console.log('========================================');
    console.log(`Passed: ${testResults.passed}`);
    console.log(`Failed: ${testResults.failed}`);
    console.log(`Total:  ${testResults.passed + testResults.failed}`);
    
    if (testResults.failed > 0) {
        console.log('\nFailed Tests:');
        testResults.tests
            .filter(t => !t.passed)
            .forEach(t => console.log(`  - ${t.name}: ${t.message}`));
    }

    console.log('\n========================================');
    console.log('API Testing Complete!');
    console.log('========================================');
}

// Run tests
runAllTests().catch(console.error);
