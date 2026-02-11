#!/bin/bash

echo "🧪 Testing AuthFlow Better-Auth Integration"
echo "==========================================="

BASE_URL="http://localhost:5000"
FRONTEND_URL="http://localhost:3000"

echo "1. Testing backend health..."
curl -s "$BASE_URL/health" | jq .status || echo "❌ Backend not responding"

echo ""
echo "2. Testing user registration..."
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/sign-up/email" \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"testpass123","name":"Test User"}')

echo "Registration response: $REGISTER_RESPONSE"

# Extract token from registration response
TOKEN=$(echo "$REGISTER_RESPONSE" | jq -r '.token // empty')

if [ -n "$TOKEN" ]; then
  echo "✅ Registration successful, token: $TOKEN"
else
  echo "❌ Registration failed"
fi

echo ""
echo "3. Testing user login..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/sign-in/email" \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"testpass123"}')

echo "Login response: $LOGIN_RESPONSE"

# Extract token from login response
LOGIN_TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.token // empty')

if [ -n "$LOGIN_TOKEN" ]; then
  echo "✅ Login successful, token: $LOGIN_TOKEN"
else
  echo "❌ Login failed"
  exit 1
fi

echo ""
echo "4. Testing session validation..."
SESSION_RESPONSE=$(curl -s -X GET "$BASE_URL/api/auth/session" \
  -H "Cookie: better-auth.session_token=$LOGIN_TOKEN")

echo "Session response: $SESSION_RESPONSE"

if echo "$SESSION_RESPONSE" | jq -e '.user' > /dev/null 2>&1; then
  echo "✅ Session validation successful"
else
  echo "❌ Session validation failed"
fi

echo ""
echo "5. Testing logout..."
LOGOUT_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/sign-out" \
  -H "Cookie: better-auth.session_token=$LOGIN_TOKEN")

echo "Logout response: $LOGOUT_RESPONSE"

echo ""
echo "6. Testing frontend accessibility..."
if curl -s "$FRONTEND_URL" > /dev/null; then
  echo "✅ Frontend is accessible at $FRONTEND_URL"
else
  echo "❌ Frontend not accessible"
fi

echo ""
echo "🎉 Authentication flow testing complete!"
echo ""
echo "📖 Manual testing steps:"
echo "   1. Open $FRONTEND_URL in your browser"
echo "   2. Try registering a new user"
echo "   3. Try logging in"
echo "   4. Verify dashboard access"
echo "   5. Try logging out"