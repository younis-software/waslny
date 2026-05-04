// Reset Admin Password Script
// This directly connects to MongoDB to reset the admin password

const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

async function resetAdminPassword() {
    const MONGO_URI = "mongodb+srv://Mohammed-dbuser:Kingdice_2004@al-imdad-digital.ra1hh2r.mongodb.net/?appName=Al-Imdad-Digital";
    
    console.log('Connecting to MongoDB...');
    
    const client = new MongoClient(MONGO_URI);
    
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        
        const db = client.db();
        const usersCollection = db.collection('users');
        
        // Find admin user
        const adminUser = await usersCollection.findOne({ role: 'admin' });
        
        if (!adminUser) {
            console.log('No admin user found. Creating new admin...');
            
            // Create new admin
            const hashedPassword = await bcrypt.hash('younis&mohammed04', 10);
            const newAdmin = {
                username: 'admin114',
                email: 'admin@energydrop.com',
                phoneNumber: '0500000000',
                password: hashedPassword,
                role: 'admin',
                isVerified: true,
                isActive: true,
                createdAt: new Date()
            };
            
            await usersCollection.insertOne(newAdmin);
            console.log('✓ Admin account created successfully!');
            console.log('Username: admin114');
            console.log('Password: younis&mohammed04');
        } else {
            console.log('Found admin user:', adminUser.username, adminUser.email);
            console.log('Current password hash:', adminUser.password.substring(0, 20) + '...');
            
            // Reset password
            const hashedPassword = await bcrypt.hash('younis&mohammed04', 10);
            await usersCollection.updateOne(
                { _id: adminUser._id },
                { $set: { password: hashedPassword } }
            );
            
            console.log('✓ Admin password reset successfully!');
            console.log('Username: admin114');
            console.log('Password: younis&mohammed04');
        }
        
    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}

resetAdminPassword();
