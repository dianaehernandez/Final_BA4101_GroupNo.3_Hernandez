const express = require('express');
const path = require('path');
const app = express();

// Set up port for deployment compatibility (Render)
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine to handle HTML templates
app.set('view engine', 'ejs');

// Root route - Display student information
app.get('/', (req, res) => {
    // Student information as required
    const studentInfo = {
        fullName: 'Diana Hernandez',
        classSection: 'BA4101',
        inspirationalQuote: 'You are capable of more than you know.'
    };
    
    // Send HTML response with student information
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>IT 412 Final Project - ${studentInfo.fullName}</title>
            <link rel="stylesheet" href="/style.css">
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
        </head>
        <body>
            <div class="container">
                <header class="header">
                    <h1 class="main-title">IT 412 - Platform Technologies</h1>
                    <h2 class="subtitle">Final Project</h2>
                </header>
                
                <main class="content">
                    <div class="info-card">
                        <h3 class="section-title">Student Information</h3>
                        <div class="info-item">
                            <span class="label">Full Name:</span>
                            <span class="value">${studentInfo.fullName}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Class Section:</span>
                            <span class="value">${studentInfo.classSection}</span>
                        </div>
                    </div>
                    
                    <div class="quote-card">
                        <h3 class="section-title">Inspirational Quote</h3>
                        <blockquote class="quote">
                            "${studentInfo.inspirationalQuote}"
                        </blockquote>
                    </div>
                </main>
                
                <footer class="footer">
                    <p>&copy; 2025 ${studentInfo.fullName} | Batangas State University</p>
                </footer>
            </div>
        </body>
        </html>
    `);
});

// Health check route for deployment
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        message: 'Server is running successfully',
        timestamp: new Date().toISOString()
    });
});

// Handle 404 errors
app.use((req, res) => {
    res.status(404).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>404 - Page Not Found</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <div class="error-card">
                    <h1>404 - Page Not Found</h1>
                    <p>The page you're looking for doesn't exist.</p>
                    <a href="/" class="home-link">Go back to home</a>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Access the application at: http://localhost:${PORT}`);
    console.log(`🎯 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Export app for testing purposes
module.exports = app;