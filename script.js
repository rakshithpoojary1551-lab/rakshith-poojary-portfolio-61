< !DOCTYPE html >
    <html lang="en">
        <head>
            <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Rakshith - Personal Website</title>
                    <link rel="stylesheet" href="style.css">
                        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"> <!-- For icons -->
                            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&family=Roboto:wght@400;500&display=swap" rel="stylesheet"> <!-- Google Fonts -->
                            </head>
                            <body>
                                <header>
                                    <div class="hero">
                                        <h1>Welcome to My Personal Website</h1>
                                        <p>Hi, I'm Rakshith! Explore my skills, ideas, and more.</p>
                                        <a href="#about" class="cta-button">Learn More About Me</a>
                                        <button id="dark-mode-btn" class="dark-mode-toggle" onclick="toggleDarkMode()"><i class="fas fa-moon"></i> Dark Mode</button>
                                    </div>
                                </header>

                                <nav>
                                    <a href="#home">Home</a>
                                    <a href="#skills">Skills</a>
                                    <a href="#details">Personal Details</a>
                                    <a href="#projects">Projects</a>
                                    <a href="#ideas">Innovation Hub</a>
                                    <a href="#contact">Contact Me</a>
                                    <a href="#about">About Me</a>
                                </nav>

                                <section id="home">
                                    <h2>Home</h2>
                                    <p>This is the landing page. Add a photo or video here. Welcome to my site!</p>
                                </section>

                                <section id="skills">
                                    <h2>My Skills</h2>
                                    <div class="skills-grid">
                                        <div class="skill-badge">Python</div>
                                        <div class="skill-badge">Data Science</div>
                                        <div class="skill-badge">C Language</div>
                                        <div class="skill-badge">Using Open Source, AI</div>
                                    </div>
                                </section>

                                <section id="details">
                                    <h2>Personal Details</h2>
                                    <p><strong>Name:</strong> Rakshith</p>
                                    <p><strong>Age:</strong> 21</p>
                                    <p><strong>Location:</strong> Indian</p>
                                    <!-- Add more as needed, but keep it private -->
                                </section>

                                <section id="projects">
                                    <h2>Projects</h2>
                                    <div class="project-grid">
                                        <div class="project-card highlight-project">
                                            <div class="project-tag">Advanced Python</div>
                                            <h3>Facial Recognition Attendance System</h3>
                                            <p>An automated attendance solution using Python, OpenCV, and Deep Learning to identify faces in real-time and log attendance automatically.</p>
                                            <div class="project-tech">
                                                <span>OpenCV</span>
                                                <span>Python</span>
                                                <span>Data Science</span>
                                            </div>
                                        </div>
                                        <div class="project-card">
                                            <div class="project-tag">Web Dev</div>
                                            <h3>My Personal Portfolio</h3>
                                            <p>A fully responsive website built with HTML, CSS, and JavaScript to showcase my journey and innovation hub.</p>
                                            <button class="share-btn" onclick="shareWebsite()">Share Website</button>
                                        </div>
                                    </div>
                                </section>

                                <section id="ideas">
                                    <h2>Innovation Hub</h2>
                                    <div class="innovation-container">
                                        <div class="ideas-box">
                                            <h3>?? My Future Ideas</h3>
                                            <ul class="ideas-list">
                                                <li>?? Build a personal brand</li>
                                                <li>?? Learn advanced AI coding</li>
                                                <li>?? Create helpful community apps</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                <section id="contact">
                                    <h2>Contact Me</h2>
                                    <p>Email: poojariirakshith7@gmail.com</p>
                                    <p>Phone: [Your Phone Number]</p>
                                    <p>Social: <a href="#" class="social-link"><i class="fab fa-linkedin"></i> LinkedIn</a> | <a href="#" class="social-link"><i class="fab fa-twitter"></i> Twitter</a></p>
                                    <form onsubmit="return validateForm()">
                                        <label for="email">Email:</label>
                                        <input type="email" id="email" name="email" required>
                                            <label for="message">Message:</label>
                                            <textarea id="message" name="message" required></textarea>
                                            <button type="submit">Send Message</button>
                                    </form>
                                </section>

                                <section id="about">
                                    <h2>About Me</h2>
                                    <div class="about-grid">
                                        <div class="info-card">
                                            <h3>Education</h3>
                                            <ul>
                                                <li><strong>B.COM:</strong> 79%</li>
                                                <li><strong>PUC:</strong> 75%</li>
                                                <li><strong>SSLC:</strong> 74%</li>
                                            </ul>
                                        </div>
                                        <div class="info-card">
                                            <h3>Technical Skills</h3>
                                            <p>Data Science | Python | C</p>
                                            <p class="highlight">"I want live with code."</p>
                                        </div>
                                        <div class="info-card">
                                            <h3>Hobbies</h3>
                                            <p>Creative Writer | Drawing Imaginary | Cricket | Chess</p>
                                            <p>Learning and Following about Stock Market</p>
                                        </div>
                                        <div class="info-card">
                                            <h3>Soft Skills</h3>
                                            <p>Positive Person | Adaptability</p>
                                        </div>
                                    </div>
                                </section>

                                <footer>
                                    <p>&copy; 2025 Rakshith. All rights reserved.</p>
                                    <div class="social-footer">
                                        <a href="#" class="social-link"><i class="fab fa-github"></i></a>
                                        <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                                    </div>
                                </footer>

                                <button id="back-to-top" onclick="scrollToTop()"><i class="fas fa-arrow-up"></i></button>

                                <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/emailjs.min.js"></script>
                                <script src="script.js"></script>
                            </body>
                        </html>