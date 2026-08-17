  <!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>My Portfolio</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

<link rel="stylesheet" href="style.css">

</head>

<body>


<nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">

<div class="container">

<button class="navbar-toggler ms-auto"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navbarNav">

<span class="navbar-toggler-icon"></span>

</button>

<div class="collapse navbar-collapse justify-content-center"
id="navbarNav">

<ul class="navbar-nav">

<li class="nav-item">
<a class="nav-link px-4" href="#about">
About Me
</a>
</li>

<li class="nav-item">
<a class="nav-link px-4" href="#work">
My Work
</a>
</li>

<li class="nav-item">
<a class="nav-link px-4" href="#stack">
My Stack
</a>
</li>

<li class="nav-item">
<a class="nav-link px-4" href="#contact">
Contact Me
</a>
</li>

</ul>

</div>

</div>

</nav>


<section id="about" class="hero">

<div class="container">

<div class="row align-items-center">

<div class="col-lg-4 text-center">

<img src="WhatsApp Image 2026-08-09 at 10.55.59 PM.jpeg"
class="img-fluid rounded-circle profile-img"
alt="Profile">

</div>

<div class="col-lg-8">

<h1 class="display-4 fw-bold">
Muhammad Saad Khan
</h1>

<h3 class="text-primary mb-3">
Front-End Web Developer
</h3>

<p class="lead w-75">

I am passionate about creating beautiful,
responsive and interactive websites using
HTML, CSS ,JavaScript and Bootstrap.

<br><br>

</p>

<a href="#work"
class="btn btn-primary btn-lg me-3">

Lets Build Something

</a>


</div>

</div>

</div>

</section>


<section id="work" class="py-5">

<div class="container">

<h2 class="text-center fw-bold mb-5">

My Work

</h2>

<div class="row g-4">

<div class="col-md-4">

<div class="card h-100 shadow">

<img src="to .png"
class="card-img-top"
alt="To DO List">

<div class="card-body">

<h4 class="card-title">

To Do List

</h4>

<p class="card-text">


</p>

<a href="to do list/index.html"
class="btn btn-primary">

View Project

</a>

</div>

</div>

</div>


<div class="col-md-4">

<div class="card h-100 shadow">

<img src="guess.png"
class="card-img-top"
alt="Guess The Number">

<div class="card-body">

<h4 class="card-title">

Guess The Number

</h4>

<p class="card-text">


</p>

<a href="guess the number/index.html"
class="btn btn-primary">

View Project

</a>

</div>

</div>

</div>


<div class="col-md-4">

<div class="card h-100 shadow">

<img src="hang.png"
class="card-img-top"
alt="Hangman">

<div class="card-body">

<h4 class="card-title">

Hangman

</h4>

<p class="card-text">


</p>

<a href="Hangman/index.html"
class="btn btn-primary">

View Project

</a>

</div>

</div>

</div>

<div class="col-md-4">
  
  <div class="card h-100 shadow">

    <img src="tic.png"
    class="card-img-top"
    alt="tic tac toe">

    <div class="card-body">

      <h4 class="card-title">
        Tic Tac Toe
      </h4>

      <p class="card-text"></p>

      <a href="tic tac toe/index.html" class="btn btn-primary">

        View Project

      </a>
    </div>
  </div>
</div>

</div>

</div>

</section>
 
<section id="stack" class="py-5">

    <div class="container">

        <h2 class="text-center mb-5">My Stack</h2>

        <div class="row justify-content-center g-4">

            <div class="col-md-3 col-sm-6">
                <div class="stack-card text-center">
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
                        alt="HTML5 Logo"
                        class="stack-logo">

                    <h3>HTML</h3>
                </div>
            </div>


            <div class="col-md-3 col-sm-6">
                <div class="stack-card text-center">
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
                        alt="CSS3 Logo"
                        class="stack-logo">

                    <h3>CSS</h3>
                </div>
            </div>


            <div class="col-md-3 col-sm-6">
                <div class="stack-card text-center">
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                        alt="JavaScript Logo"
                        class="stack-logo">

                    <h3>JavaScript</h3>
                </div>
            </div>

            <div class="col-md-3 col-sm-6">
                <div class="stack-card text-center">
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"
                        alt="Bootstrap Logo"
                        class="stack-logo">

                    <h3>Bootstrap</h3>
                </div>
            </div>

        </div>

    </div>

</section>

<section id="contact" class="Contact-section py-5">

<div class="container">

<h2 class="text-center mb-5">Contact Me</h2>

    <div class="row justify-content-center">
        
        <div class="col-lg-8">
            
            <form id="contactForm">
                
                <div class="mb-3">
                    
                    <label class="form-label">
                        Full Name
                    </label>
                    
                    <input
                    type="text"
                    id="name"
                    class="form-control"
                    placeholder="Enter your name"
                    required>
                    
                
                </div>
                
                <div class="mb-3">
                    
                    <label class="form-label">
                        Email Address
                    </label>
                    
                    <input
                    type="email"
                    id="email"
                    class="form-control"
                    placeholder="Enter your email"
                    required>
                    
                </div>
                
                <div class="mb-3">
                    
                    <label class="form-label">
                        Message
                    </label>
                    
                    <textarea
                    id="message"
                    class="form-control"
                    rows="6"
                    placeholder="Write your message"
                    required>
                </textarea>
                
            </div>
            
            <button
            type="submit"
            class="btn btn-primary w-100"
            id="submitBtn">
            
            Send Message
            
        </button>
        
    </form>
    
</div>

</div>

</div>

</div>

</section>

<footer class="bg-dark text-white text-center py-4">

<p class="mb-1">

© 2026 Muhammad Saad Khan

</p>


</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/index.min.js"></script>

<script src="script.js"></script>

</body>

</html>