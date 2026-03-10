# Admin Configuration Guide

This document explains how admin users are identified and managed in the Real Estate Portal.

## Admin Identification

The system identifies admin users using **two methods**:

### 1. Email-Based Admin (Environment Variable)

Admin users can be specified by their email addresses in the `.env.local` file:

```env
# Single admin email
NEXT_PUBLIC_ADMIN_EMAIL=rajadiglobal@gmail.com

# Multiple admin emails (comma-separated)
NEXT_PUBLIC_ADMIN_EMAIL=admin1@example.com,admin2@example.com,admin3@example.com
```

**Features:**
- Supports multiple admin emails separated by commas
- No spaces needed (system trims whitespace automatically)
- Emails in this list are treated as admins regardless of their `user_type` in the database

### 2. Database-Based Admin (user_type field)

Users with `user_type: "admin"` in the MongoDB database are automatically treated as admins.

**To set a user's type to admin in MongoDB:**

```javascript
db.users.updateOne(
  { email: "rajadiglobal@gmail.com" },
  { $set: { user_type: "admin" } }
)
```

## Admin Privileges

Admin users have the following special privileges:

1. **Verification Access**: Can verify or reject buyer requirements
2. **Admin Menu**: Special admin menu items in navigation (if implemented)
3. **Account Type Protection**: Admin account type cannot be changed through the UI

## Account Type Protection

### Frontend Protection

- Admin users see "Admin" as their account type in the profile (disabled input field)
- The account type dropdown is completely hidden for admin users
- Regular users cannot select "Admin" from the account type dropdown

### Backend Protection

- The backend API prevents any updates to the `user_type` field for admin users
- Even if a malicious request is sent, admin status cannot be changed via the API
- Admin check is performed on both email list and database `user_type` field

## How It Works

When a user logs in or updates their profile, the system checks:

```
isAdmin = (user.email IN admin_email_list) OR (user.user_type === "admin")
```

If either condition is true, the user is treated as an admin and:
- Their account type is displayed as "Admin"
- They cannot change their account type
- They have access to admin-only features

## Security Considerations

1. **Environment Variable**: The `NEXT_PUBLIC_ADMIN_EMAIL` is public (sent to browser), so don't rely solely on this for security
2. **Database Field**: The `user_type` field in the database is authoritative and cannot be changed by regular users
3. **Backend Validation**: Always validate admin status on the backend for sensitive operations
4. **Multiple Layers**: Using both methods provides flexibility and redundancy

## Example Configuration

### Development (.env.local)
```env
NEXT_PUBLIC_ADMIN_EMAIL=dev-admin@example.com,test-admin@example.com
```

### Production (.env.production)
```env
NEXT_PUBLIC_ADMIN_EMAIL=admin@yourdomain.com,owner@yourdomain.com
```

## Adding a New Admin

### Method 1: Add to Email List
Add the email to `NEXT_PUBLIC_ADMIN_EMAIL` in your environment file.

### Method 2: Update Database
Run the MongoDB command to set `user_type: "admin"`:
```javascript
db.users.updateOne(
  { email: "newadmin@example.com" },
  { $set: { user_type: "admin" } }
)
```

### Best Practice
Use both methods for maximum security:
1. Add email to environment variable for immediate access
2. Update database to make it permanent and backend-validated

## Troubleshooting

**Problem**: User not recognized as admin after adding to email list

**Solution**: 
- Restart the Next.js development server after changing `.env.local`
- Clear browser cache and cookies
- Check browser console for admin detection logs

**Problem**: Admin can still change account type

**Solution**:
- Verify the email matches exactly (no extra spaces)
- Check if user is logging in with the correct email
- Verify environment variable is set correctly: `echo $NEXT_PUBLIC_ADMIN_EMAIL`
