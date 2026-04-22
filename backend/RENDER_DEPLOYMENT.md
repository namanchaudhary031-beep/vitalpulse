# VitalPulse Backend - Render Deployment Guide

## Environment Variables for Render

When deploying the backend to Render, add these environment variables:

```env
# Server Configuration
PORT=8000
NODE_ENV=production

# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://neondb_owner:npg_toNfYMEy9R3P@ep-old-glitter-a1oqzpnr-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

# JWT Secret (IMPORTANT: Change this in production!)
JWT_SECRET=vitalpulse_secret_key_2024_change_in_production

# Gemini API Key (Add your actual key)
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Frontend URL (Your Vercel deployment)
FRONTEND_URL=https://vitalpulse.vercel.app
```

## Render Service Configuration

### Build Command
```bash
npm install && npx prisma generate && npx prisma migrate deploy
```

### Start Command
```bash
npm start
```

### Root Directory
```
backend
```

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000` (local development)
- `http://localhost:3001` (local development alternate port)
- `https://vitalpulse.vercel.app` (production)
- `https://vitalpulse-*.vercel.app` (Vercel preview deployments)

## Authentication Flow

1. **Signup**: POST `/api/auth/signup`
   - Creates user account
   - Returns JWT token
   - Sets httpOnly cookie

2. **Login**: POST `/api/auth/login`
   - Validates credentials
   - Returns JWT token and user name
   - Sets httpOnly cookie

3. **Protected Routes**: 
   - Use `authenticateUser` middleware
   - Token checked from cookies or Authorization header
   - Format: `Authorization: Bearer <token>`

## Common Issues & Fixes

### Issue: CORS errors
**Solution**: Ensure FRONTEND_URL matches your Vercel deployment URL

### Issue: Authentication not working
**Checklist**:
- ✅ CORS origins include your frontend URL
- ✅ Credentials: true in CORS config
- ✅ Frontend sends credentials: 'include' in fetch
- ✅ JWT_SECRET is set
- ✅ Database is accessible

### Issue: Database connection fails
**Solution**: Verify DATABASE_URL is correct and Neon database is accessible

## Testing Backend

### Test API is running
```bash
curl https://vitalpulse.onrender.com
```

### Test Signup
```bash
curl -X POST https://vitalpulse.onrender.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","phoneNumber":"1234567890","password":"test123","confirmPassword":"test123"}'
```

### Test Login
```bash
curl -X POST https://vitalpulse.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

## Security Notes

1. **Change JWT_SECRET** in production to a strong random string
2. **Keep GEMINI_API_KEY** secret
3. **Database credentials** should never be committed to git
4. **Use HTTPS** in production (Render provides this automatically)
5. **httpOnly cookies** prevent XSS attacks
6. **sameSite: 'none'** required for cross-origin cookies in production

## Deployment Checklist

- [ ] Create Render Web Service
- [ ] Connect GitHub repository
- [ ] Set root directory to `backend`
- [ ] Add all environment variables
- [ ] Deploy service
- [ ] Run database migrations
- [ ] Test authentication endpoints
- [ ] Update frontend NEXT_PUBLIC_API_URL (if not using fallback)
- [ ] Deploy frontend to Vercel
- [ ] Test end-to-end authentication flow
