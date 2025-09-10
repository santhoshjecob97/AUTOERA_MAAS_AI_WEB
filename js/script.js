document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Active link highlighting based on scroll position
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
    
    // Show/hide back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    }
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
  
  // Project filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
  
  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll('.skill-level');
  
  function animateSkillBars() {
    skillBars.forEach(bar => {
      const level = bar.getAttribute('data-level');
      bar.style.width = level + '%';
    });
  }
  
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        
        // Special case for skill bars
        if (entry.target.classList.contains('skill-bar')) {
          animateSkillBars();
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
  
  // Set current year in footer
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  
  // Animate stats counting
  const statNumbers = document.querySelectorAll('.stat-number');
  
  function animateStats() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      
      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          clearInterval(counter);
          stat.textContent = target;
        } else {
          stat.textContent = Math.floor(current);
        }
      }, 16);
    });
  }
  
  // Only animate stats when they come into view
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  const aboutStats = document.querySelector('.about-stats');
  if (aboutStats) {
    aboutStats.querySelectorAll('.stat-item').forEach(item => {
      statsObserver.observe(item);
    });
  }

  // ROI Calculator Functionality
  const roiForm = document.getElementById('roi-form');
  if (roiForm) {
    roiForm.addEventListener('input', calculateROI);
    roiForm.addEventListener('submit', function(e) {
      e.preventDefault();
      calculateROI();
      // Show demo booking form or redirect
      showDemoBooking();
    });
  }

  function calculateROI() {
    const monthlyRevenue = parseFloat(document.getElementById('monthly-revenue').value) || 0;
    const avgTicketSize = parseFloat(document.getElementById('avg-ticket').value) || 0;
    const monthlyCustomers = parseFloat(document.getElementById('monthly-customers').value) || 0;
    const currentEfficiency = parseFloat(document.getElementById('current-efficiency').value) || 50;

    // AUTOERA ROI Calculations based on proven metrics
    const efficiencyImprovement = 78; // 78% time savings
    const costReduction = 285; // 285% cost savings
    const accuracyImprovement = 99.2; // 99.2% accuracy

    // Calculate improvements
    const newEfficiency = Math.min(95, currentEfficiency + (efficiencyImprovement * (100 - currentEfficiency) / 100));
    const additionalRevenue = monthlyRevenue * (efficiencyImprovement / 100);
    const costSavings = (monthlyRevenue * 0.3) * (costReduction / 100); // Assuming 30% operational costs
    const customerIncrease = monthlyCustomers * 0.25; // 25% more customers due to better service
    
    const monthlyGain = additionalRevenue + costSavings + (customerIncrease * avgTicketSize);
    const yearlyGain = monthlyGain * 12;
    const autoeraCost = 50000; // Annual cost estimate
    const netGain = yearlyGain - autoeraCost;
    const roiPercentage = ((netGain / autoeraCost) * 100).toFixed(0);

    // Update results
    updateROIResults({
      monthlyGain: monthlyGain.toFixed(0),
      yearlyGain: yearlyGain.toFixed(0),
      roiPercentage: roiPercentage,
      newEfficiency: newEfficiency.toFixed(1),
      costSavings: costSavings.toFixed(0),
      additionalCustomers: customerIncrease.toFixed(0)
    });
  }

  function updateROIResults(results) {
    const elements = {
      'monthly-gain': results.monthlyGain,
      'yearly-gain': results.yearlyGain,
      'roi-percentage': results.roiPercentage,
      'efficiency-improvement': results.newEfficiency,
      'cost-savings': results.costSavings,
      'customer-increase': results.additionalCustomers
    };

    Object.entries(elements).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = value;
      }
    });

    // Show results section
    const resultsSection = document.querySelector('.roi-results');
    if (resultsSection) {
      resultsSection.style.display = 'block';
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function showDemoBooking() {
    const demoSection = document.getElementById('contact');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Demo booking form functionality
  const demoForm = document.getElementById('demo-form');
  if (demoForm) {
    demoForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Simulate form submission
      showFormSuccess('Thank you! We\'ll contact you within 24 hours to schedule your personalized demo.');
      
      // Reset form
      this.reset();
    });
  }

  // Newsletter signup
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = this.querySelector('input[type="email"]').value;
      
      // Simulate newsletter signup
      showFormSuccess('Successfully subscribed to AUTOERA updates!');
      
      // Reset form
      this.reset();
    });
  }

  function showFormSuccess(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--success-color, #4CAF50);
      color: white;
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 5000);
  }

  // Animate hero stats on load
  const heroStats = document.querySelectorAll('.hero-stat .stat-number');
  if (heroStats.length > 0) {
    setTimeout(() => {
      heroStats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count') || stat.textContent);
        animateNumber(stat, target, 2000);
      });
    }, 1000);
  }

  function animateNumber(element, target, duration) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        element.textContent = target;
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }

  // Solution cards hover effects
  const solutionCards = document.querySelectorAll('.solution-card');
  solutionCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Pricing plan selection
  const pricingCards = document.querySelectorAll('.pricing-card');
  pricingCards.forEach(card => {
    const button = card.querySelector('.cta-button');
    if (button) {
      button.addEventListener('click', function() {
        const planName = card.querySelector('h3').textContent;
        // Scroll to demo form and pre-fill plan selection
        const demoSection = document.getElementById('contact');
        if (demoSection) {
          demoSection.scrollIntoView({ behavior: 'smooth' });
          
          // Pre-fill plan in demo form if field exists
          const planField = document.querySelector('select[name="plan"]');
          if (planField) {
            planField.value = planName.toLowerCase();
          }
        }
      });
    }
  });

  // Theme Toggle Functionality
  const themeToggle = document.querySelector('.theme-toggle');
  const body = document.body;
  const icon = themeToggle?.querySelector('i');

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  body.setAttribute('data-theme', currentTheme);
  
  // Update icon based on current theme
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Update icon
      if (icon) {
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
      
      // Add transition class for smooth theme change
      body.classList.add('theme-transition');
      setTimeout(() => {
        body.classList.remove('theme-transition');
      }, 300);
    });
  }

  // Enhanced scroll animations
  const enhancedObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        
        // Add stagger animation to child elements
        const staggerItems = entry.target.querySelectorAll('.stagger-item');
        staggerItems.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add('animate');
          }, index * 100);
        });
        
        scrollObserver.unobserve(entry.target);
      }
    });
  }, enhancedObserverOptions);

  // Observe elements for scroll animations
  document.querySelectorAll('[data-animate], .solution-card, .pricing-card, .crisis-stat').forEach(el => {
    scrollObserver.observe(el);
  });

  // Parallax effect for hero section
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.speed || 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Smooth reveal for ROI results
  function revealROIResults() {
    const resultsCards = document.querySelectorAll('.roi-result-card');
    resultsCards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('reveal');
      }, index * 150);
    });
  }

  // Call reveal function when ROI is calculated
  const originalUpdateROIResults = updateROIResults;
  updateROIResults = function(results) {
    originalUpdateROIResults(results);
    setTimeout(revealROIResults, 300);
  };
});