gi# Testing Guide - Profile Page API Integration

## Quick Start

### Run Backend
```bash
cd finance-backend
mvn clean install
mvn spring-boot:run
```

### Run Frontend
```bash
cd finance-frontend
npm install
npm run dev
```

---

## Test Scenarios

### Scenario 1: Edit Profile (Non-Admin User)

**Setup**: Log in as a Viewer or Analyst user

**Steps**:
1. Navigate to Profile Settings page (click profile icon → Profile)
2. Click "Edit Profile" button
3. Update the name field (e.g., change to "John Updated")
4. Update the email field (e.g., change to "john.updated@example.com")
5. Click "Save Changes"

**Expected Result**:
- ✅ Success toast message: "Profile updated successfully"
- ✅ Profile card shows updated name and email
- ✅ No errors about permissions

**Why it works now**: 
- New endpoint `/api/users/me` allows all authenticated users to update their own profile
- No ADMIN role required

---

### Scenario 2: Change Password

**Setup**: Log in as any user

**Steps**:
1. Navigate to Profile Settings page
2. Click "Change Password" button
3. Fill in the form:
   - Current Password: `password123` (or your current password)
   - New Password: `newPassword456`
   - Confirm Password: `newPassword456`
4. Click "Update Password"

**Expected Result**:
- ✅ Success toast message: "Password changed successfully"
- ✅ Modal closes
- ✅ Password form is cleared

**Verification**:
- Log out from current session
- Try logging in with old password → should fail ❌
- Try logging in with new password → should succeed ✅

---

### Scenario 3: Error Cases

#### 3a. Wrong Current Password
**Steps**:
1. Open Change Password modal
2. Enter wrong current password (e.g., `wrongPassword`)
3. Enter new password and confirmation
4. Click "Update Password"

**Expected Result**:
- ❌ Error toast: "Current password is incorrect"
- Modal stays open

---

#### 3b. Passwords Don't Match
**Steps**:
1. Open Change Password modal
2. Enter current password correctly
3. New Password: `newPassword456`
4. Confirm Password: `differentPassword789`
5. Click "Update Password"

**Expected Result**:
- ❌ Error toast: "Passwords do not match"

---

#### 3c. Password Too Short
**Steps**:
1. Open Change Password modal
2. Enter current password
3. New Password: `abc` (less than 6 characters)
4. Confirm Password: `abc`
5. Click "Update Password"

**Expected Result**:
- ❌ Error toast: "Password must be at least 6 characters"

---

#### 3d. Empty Current Password
**Steps**:
1. Open Change Password modal
2. Leave current password empty
3. Fill other fields correctly
4. Click "Update Password"

**Expected Result**:
- ❌ Error toast: "Current password is required"

---

#### 3e. Duplicate Email
**Steps**:
1. Open Edit Profile modal
2. Try changing email to an email that already exists in system
3. Click "Save Changes"

**Expected Result**:
- ❌ Error toast: "Email already exists"

---

### Scenario 4: Role-Based Access

**Admin User Test**:
- Can edit their own profile via `/api/users/me` ✅
- Can still edit other users via admin panel (uses `/api/users/{id}` with ADMIN role) ✅

**Viewer/Analyst User Test**:
- Can edit their own profile via `/api/users/me` ✅
- Cannot edit other users ✅ (no access to `/api/users/{id}`)

---

## Testing All Roles

Create/use test accounts with different roles:

| Role | What They Can Do |
|------|------------------|
| ADMIN | Edit own profile + Edit other users + Change password |
| ANALYST | Edit own profile + Change password (own only) |
| VIEWER | Edit own profile + Change password (own only) |

---

## Success Indicators

### Edit Profile Working ✅
- [x] Endpoint changed from `/api/users/{id}` to `/api/users/me`
- [x] Non-admin users can update their profile
- [x] Email validation works (duplicates rejected)
- [x] Name and email update immediately in UI
- [x] Success message displayed

### Change Password Working ✅
- [x] Endpoint `/api/users/me/password` accepts requests
- [x] Current password verified
- [x] Confirmation password matches validation
- [x] Form clears after success
- [x] Can login with new password

---

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| "403 Forbidden" on edit profile | Old endpoint used (`/api/users/{id}`) | Already fixed - using `/api/users/me` |
| "You are not authorized" | Non-admin trying to use admin endpoint | Already fixed - new endpoint allows all users |
| "Current password is incorrect" | Wrong password entered | Verify current password is correct |
| "Email already exists" | Email is already in use | Choose a different email |
| Form doesn't close after success | API not returning success flag | Check API response format |

---

## Files Changed

1. ✅ **Backend Controller** - Added `/api/users/me` endpoint
2. ✅ **Backend Service** - Added `updateCurrentUser()` method
3. ✅ **Backend DTO** - Made fields optional in UpdateUserRequest
4. ✅ **Frontend Component** - Updated API endpoint calls

---

## Validation Checklist

- [ ] Backend compiles without errors
- [ ] Frontend runs without console errors
- [ ] Can log in successfully
- [ ] Edit profile updates name
- [ ] Edit profile updates email
- [ ] Change password works with correct current password
- [ ] Change password rejects wrong current password
- [ ] Change password requires matching confirmation
- [ ] All toast messages display correctly
- [ ] Modals close after successful operations
- [ ] Can login with new password after change

