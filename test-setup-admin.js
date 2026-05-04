// Setup Admin Account
const API_BASE = 'http://127.0.0.1:5003/api';

async function setupAdmin() {
    console.log('Setting up admin account...');
    
    try {
        // Try to create admin
        const res = await fetch(`${API_BASE}/setup/create-admin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        
        const data = await res.json();
        
        if (data.success) {
            console.log('✓ Admin account created successfully!');
            console.log('Username:', data.credentials.username);
            console.log('Email:', data.credentials.email);
            console.log('Password:', data.credentials.password);
        } else {
            console.log('ℹ', data.message);
            if (data.admin) {
                console.log('Existing admin:', data.admin);
            }
        }
    } catch (err) {
        console.log('Error:', err.message);
    }
    
    // Try to login with admin credentials
    console.log('\nTrying to login with admin credentials...');
    
    try {
        const loginRes = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'admin114',
                password: 'younis&mohammed04'
            })
        });
        
        const loginData = await loginRes.json();
        
        if (loginData.success && loginData.user.role === 'admin') {
            console.log('✓ Admin login successful!');
            console.log('Token:', loginData.token.substring(0, 30) + '...');
            console.log('User:', loginData.user);
        } else {
            console.log('✗ Admin login failed:', loginData.message || 'Unknown error');
        }
    } catch (err) {
        console.log('✗ Login error:', err.message);
    }
}

setupAdmin();
