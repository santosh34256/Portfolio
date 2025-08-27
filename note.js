// Counter
const incrementButton = document.getElementById("incrementButton");
const resetButton = document.getElementById("ResetButton");
const decrementButton = document.getElementById("decrementButton");
const countLabel = document.getElementById("counterLabel");

let count = 0;

incrementButton.onclick = function () {
    count++;
    countLabel.textContent = count;
};
resetButton.onclick = function () {
    count = 0;
    countLabel.textContent = count;
};
decrementButton.onclick = function () {
    count--;
    countLabel.textContent = count;
};

// Form Validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        valid = false;
    } else {
        nameInput.classList.remove('is-invalid');
    }

    if (!emailInput.value.trim() || !/^\S+@\S+\.\S+$/.test(emailInput.value)) {
        emailInput.classList.add('is-invalid');
        valid = false;
    } else {
        emailInput.classList.remove('is-invalid');
    }

    if (valid) {
        formMessage.textContent = 'Form submitted successfully (demo).';
        formMessage.className = 'text-success';
        form.reset();
    } else {
        formMessage.textContent = 'Please fix the errors above.';
        formMessage.className = 'text-danger';
    }
});

// Dynamic List
document.getElementById('addItemBtn').addEventListener('click', () => {
    const itemValue = document.getElementById('itemInput').value.trim();
    if (itemValue) {
        const li = document.createElement('li');
        li.textContent = itemValue;
        li.className = 'list-group-item';
        document.getElementById('itemList').appendChild(li);
        document.getElementById('itemInput').value = '';
    }
});

// Greeting Function (fixed so it never shows undefined)
function greetUser() {
    const name = document.getElementById("nameInput").value;
    const output = document.getElementById("greetingOutput");

    if (name.trim() === "") {
        output.innerHTML = "Please enter your name!";
        output.style.color = "red";
        return;
    }

    // Auto-detect greeting based on time
    let greeting;
    let hour = new Date().getHours();
    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    output.innerHTML = `${greeting}, ${name}! Welcome to JavaScript!`;
    output.style.color = "green";

    // Visual feedback
    output.style.backgroundColor = "#f8f9fa";
    setTimeout(() => {
        output.style.backgroundColor = "white";
    }, 500);
}


    
        // Counter functionality
document.getElementById('incrementButton').addEventListener('click', function() {
    const counterLabel = document.getElementById('counterLabel');
    let currentValue = parseInt(counterLabel.textContent);
    counterLabel.textContent = currentValue + 1;
});

document.getElementById('decrementButton').addEventListener('click', function() {
    const counterLabel = document.getElementById('counterLabel');
    let currentValue = parseInt(counterLabel.textContent);
    counterLabel.textContent = currentValue - 1;
});

document.getElementById('ResetButton').addEventListener('click', function() {
    document.getElementById('counterLabel').textContent = '0';
});

// Form validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    let isValid = true;

    // Reset validation states
    nameInput.classList.remove('is-invalid');
    emailInput.classList.remove('is-invalid');

    // Validate name
    if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        isValid = false;
    }

    // Validate email
    if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    }

    if (isValid) {
        document.getElementById('formMessage').textContent = 'Form submitted successfully!';
        document.getElementById('formMessage').className = 'mt-2 text-success';
        this.reset();
    } else {
        document.getElementById('formMessage').textContent = 'Please fix the errors above.';
        document.getElementById('formMessage').className = 'mt-2 text-danger';
    }
});

// Dynamic list functionality
document.getElementById('addItemBtn').addEventListener('click', function() {
    const input = document.getElementById('itemInput');
    const itemText = input.value.trim();
    
    if (itemText) {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = itemText;
        document.getElementById('itemList').appendChild(li);
        input.value = '';
    }
});

// Greeting functionality
function greetUser() {
    const name = document.getElementById('nameInput').value.trim();
    const output = document.getElementById('greetingOutput');
    
    if (name) {
        output.innerHTML = `<h3>Hello, ${name}!</h3>`;
    } else {
        output.innerHTML = '<p class="text-danger">Please enter your name first</p>';
    }
}
   
      function updateSizeIndicator() {
            const width = window.innerWidth;
            let size = 'Mobile';
            if (width >= 992) size = 'Desktop';
            else if (width >= 768) size = 'Tablet';
            document.getElementById('size-indicator').textContent = `Current size: ${size}`;
          }
          window.addEventListener('resize', updateSizeIndicator);
          updateSizeIndicator();
        
        
     
    

   

    window.addEventListener('scroll', function() {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
          });
        }
      });
    });
  
  
