const admin = require('../config/firebase');

const validateFirebaseToken = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ error: 'No token provided' });
    }

    const decodedToken = await admin.auth().verifyIdToken(token);
    const user = await admin.auth().getUser(decodedToken.uid);
    
    // Get user custom claims (roles)
    const customClaims = decodedToken.claims;
    
    res.json({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role: customClaims.role || 'employee',
      department: customClaims.department
    });
  } catch (error) {
    console.error('Token validation error:', error);
    res.status(401).json({ error: 'Invalid token' });
  }
};

const getUserProfile = async (req, res) => {
  try {
    if (!req.user?.uid) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const user = await admin.auth().getUser(req.user.uid);
    const userRecord = await admin.firestore().collection('users').doc(user.uid).get();
    
    res.json({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role: req.user.role,
      ...userRecord.data()
    });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ error: 'Failed to get user profile' });
  }
};

const updateUserRole = async (req, res) => {
  try {
    // Only finance admin can update roles
    if (req.user?.role !== 'finance') {
      return res.status(403).json({ error: 'Unauthorized to update roles' });
    }

    const { userId } = req.params;
    const { role, department } = req.body;

    // Validate role
    const validRoles = ['employee', 'department-head', 'finance'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Update Firebase Auth custom claims
    await admin.auth().setCustomUserClaims(userId, { role, department });
    
    // Update Firestore user document
    await admin.firestore().collection('users').doc(userId).update({
      role,
      department,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.json({ message: 'User role updated successfully' });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
};

module.exports = {
  validateFirebaseToken,
  getUserProfile,
  updateUserRole
};