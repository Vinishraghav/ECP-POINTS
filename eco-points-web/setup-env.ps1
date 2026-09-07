$envContent = @"
VITE_FIREBASE_API_KEY=AIzaSyAUulMqpDn1dpaVxJRpH-bhZCkFvTa7TLQ
VITE_FIREBASE_AUTH_DOMAIN=eco-points-85e3c.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=eco-points-85e3c
VITE_FIREBASE_STORAGE_BUCKET=eco-points-85e3c.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=329792471389
VITE_FIREBASE_APP_ID=1:329792471389:web:4bf1a1126f47d76a9a68b4
VITE_FIREBASE_MEASUREMENT_ID=G-6YXFVV8N3G
"@

$envContent | Out-File -FilePath .env -Encoding ascii -Force
Write-Host ".env file has been created successfully!"
