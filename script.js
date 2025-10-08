// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-container').forEach(page => {
        page.classList.remove('active-page');
    });

    // Show the selected page
    document.getElementById(pageId).classList.add('active-page');

    // Scroll to top
    window.scrollTo(0, 0);
}

// Service Details
function showServiceDetails(serviceType) {
    const serviceDetails = {
        electrician: {
            name: "Rajesh Kumar",
            skill: "Electrician",
            description: "Professional electrical services including wiring, installations, repairs, and maintenance for residential and commercial properties. With over 8 years of experience, I ensure safe and efficient electrical solutions.",
            details: [
                "Electrical wiring and rewiring",
                "Switchboard and socket installation",
                "Lighting fixture installation",
                "Electrical troubleshooting and repairs",
                "Safety inspections and certifications"
            ]
        },
        plumber: {
            name: "Amit Sharma",
            skill: "Plumber",
            description: "Expert plumbing services for all your needs including leak repairs, pipe installations, bathroom fittings, and drainage solutions. With 10+ years of experience, I provide reliable and lasting solutions.",
            details: [
                "Leak detection and repair",
                "Pipe installation and replacement",
                "Bathroom and kitchen fittings",
                "Drainage and sewer solutions",
                "Water heater installation"
            ]
        },
        carpenter: {
            name: "Vikram Singh",
            skill: "Carpenter",
            description: "Skilled carpentry services including furniture making, repairs, installations, and custom woodwork. With a focus on quality craftsmanship and attention to detail.",
            details: [
                "Custom furniture making",
                "Furniture repair and restoration",
                "Cabinet and shelf installation",
                "Door and window fittings",
                "Wood polishing and finishing"
            ]
        },
        technician: {
            name: "Sanjay Gupta",
            skill: "Appliance Technician",
            description: "Professional appliance repair services for all major brands. Specializing in AC, refrigerator, washing machine, and microwave repairs with genuine parts and expert service.",
            details: [
                "AC service and repair",
                "Refrigerator maintenance",
                "Washing machine repair",
                "Microwave oven servicing",
                "Small appliance repairs"
            ]
        }
    };

    const service = serviceDetails[serviceType];
    document.getElementById('provider-name').textContent = service.name;
    document.getElementById('provider-skill').textContent = service.skill;
    document.getElementById('service-description').textContent = service.description;

    // Update service details
    for (let i = 0; i < service.details.length; i++) {
        document.getElementById(`service-detail-${i + 1}`).textContent = service.details[i];
    }

    showPage('service-details');
}

// Booking Flow
let currentStep = 1;
let selectedProvider = "Rajesh Kumar";

function startBooking() {
    showPage('booking-flow');
}

function selectProvider(providerName) {
    selectedProvider = providerName;
    document.querySelectorAll('.service-item').forEach(item => {
        item.style.backgroundColor = '';
    });
    event.currentTarget.style.backgroundColor = '#f0f7ff';
}

function nextBookingStep(step) {
    document.getElementById(`booking-step-${currentStep}`).style.display = 'none';
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.add('completed');

    currentStep = step;
    document.getElementById(`booking-step-${currentStep}`).style.display = 'block';
    document.getElementById(`step-${currentStep}`).classList.add('active');

    // Update confirmation details
    if (step === 3) {
        document.getElementById('confirm-service').textContent = document.getElementById('service-type').options[document.getElementById('service-type').selectedIndex].text;
        document.getElementById('confirm-provider').textContent = selectedProvider;

        const date = new Date();
        date.setDate(date.getDate() + 1);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('confirm-datetime').textContent = `${date.toLocaleDateString('en-US', options)}, 10:00 AM - 12:00 PM`;

        document.getElementById('confirm-cost').textContent = '₹1000 - ₹2000';
    }
}

function prevBookingStep(step) {
    document.getElementById(`booking-step-${currentStep}`).style.display = 'none';
    document.getElementById(`step-${currentStep}`).classList.remove('active');

    currentStep = step;
    document.getElementById(`booking-step-${currentStep}`).style.display = 'block';
    document.getElementById(`step-${currentStep}`).classList.add('active');
}

function confirmBooking() {
    alert('Your booking has been confirmed! You will receive a confirmation email shortly.');
    showPage('dashboard');
}

// Auth Functions
function login() {
    alert('Login functionality would be implemented here. Redirecting to dashboard.');
    showPage('dashboard');
}

function signup() {
    alert('Signup functionality would be implemented here. Account created successfully!');
    showPage('dashboard');
}

// Mobile Menu Toggle
document.querySelector('.mobile-menu').addEventListener('click', function () {
    alert('Mobile menu would open here. In a real implementation, this would toggle a menu.');
});
