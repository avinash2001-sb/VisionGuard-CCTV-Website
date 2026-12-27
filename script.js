// SERVICES DATA

let services = [
  {
    icon: "fa-video",
    title: "CCTV Installation",
    description: "Professional CCTV installation for homes, shops and offices.",
  },

  {
    icon: "fa-screwdriver-wrench",
    title: "CCTV Repair",
    description: "Troubleshooting and repair for existing CCTV systems.",
  },

  {
    icon: "fa-network-wired",
    title: "Networking Solutions",
    description: "Network configuration and connectivity solutions.",
  },

  {
    icon: "fa-mobile-screen",
    title: "Remote Monitoring",
    description: "Mobile viewing configuration for supported CCTV systems.",
  },

  {
    icon: "fa-hard-drive",
    title: "DVR / NVR Setup",
    description: "Recording device installation and configuration.",
  },

  {
    icon: "fa-shield-halved",
    title: "AMC Maintenance",
    description: "Scheduled CCTV inspection and maintenance services.",
  },
];

// DISPLAY SERVICES

let serviceContainer = document.getElementById("serviceContainer");

services.forEach((service) => {
  serviceContainer.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="service-card">

                <i class="fa-solid ${service.icon}"></i>

                <h4>${service.title}</h4>

                <p>${service.description}</p>

            </div>

        </div>

    `;
});

// PRODUCTS DATA

let products = [
  {
    icon: "fa-camera",
    name: "Dome CCTV Camera",
    description: "Indoor surveillance cameras.",
  },

  {
    icon: "fa-video",
    name: "Bullet CCTV Camera",
    description: "Outdoor security cameras.",
  },

  {
    icon: "fa-wifi",
    name: "IP Camera",
    description: "Network-based surveillance cameras.",
  },

  {
    icon: "fa-hard-drive",
    name: "DVR System",
    description: "Digital video recording equipment.",
  },

  {
    icon: "fa-server",
    name: "NVR System",
    description: "Network video recording equipment.",
  },

  {
    icon: "fa-plug",
    name: "Accessories",
    description: "Cables, connectors and power supplies.",
  },
];

// DISPLAY PRODUCTS

let productContainer = document.getElementById("productContainer");

products.forEach((product) => {
  productContainer.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="product-card">

                <i class="fa-solid ${product.icon}"></i>

                <h4>${product.name}</h4>

                <p>${product.description}</p>

            </div>

        </div>

    `;
});

// PRICE CALCULATOR

function calculatePrice() {
  let count = Number(document.getElementById("cameraCount").value);

  let cameraPrice = Number(document.getElementById("cameraType").value);

  let installation = Number(document.getElementById("installation").value);

  let property = document.getElementById("property").value;

  let recorderPrice = count <= 4 ? 2500 : count <= 8 ? 4500 : 7500;

  let cablePrice = count * 250;

  let propertyCharge = property === "factory" ? 1500 : 0;

  let total =
    count * cameraPrice +
    recorderPrice +
    cablePrice +
    installation +
    propertyCharge;

  document.getElementById("priceResult").innerHTML =
    `Estimated Price: ₹${total.toLocaleString("en-IN")}`;
}

// CAMERA PLANNER

function generatePlan() {

    let property = document.getElementById("propertyType").value;

    let floors = document.getElementById("floors").value;

    let camera = document.getElementById("cameraType").value;

    let budget = Number(document.getElementById("budget").value);

    let night = document.getElementById("nightVision").value;

    let mobile = document.getElementById("mobileMonitoring").value;

    let areas = document.querySelectorAll(
        ".area-card input:checked"
    );

    let selectedAreas = [];

    areas.forEach((area) => {
        selectedAreas.push(area.value);
    });

    if (selectedAreas.length === 0) {
        alert("Please select at least one security area");
        return;
    }

    // CAMERA CALCULATION

    let cameras = selectedAreas.length;

    if (floors == 2) {
        cameras += 1;
    }

    if (floors == 3) {
        cameras += 2;
    }

    // PRICE ESTIMATION

    let cameraPrice = {
        Dome: 1200,
        Bullet: 1500,
        IP: 2200
    };

    let total = cameras * cameraPrice[camera];

    total += 2500; // DVR/NVR estimate

    total += cameras * 250; // Cable estimate

    total += 1500; // Installation estimate

    if (night === "Yes") {
        total += cameras * 300;
    }

    if (mobile === "Yes") {
        total += 500;
    }

    let result = document.getElementById("planResult");

    result.style.display = "block";

    result.innerHTML = `

        <h3>🛡️ Your Security Plan</h3>

        <p><strong>Property:</strong> ${property}</p>

        <p><strong>Floors:</strong> ${floors}</p>

        <p><strong>Camera Type:</strong> ${camera}</p>

        <p><strong>Selected Areas:</strong> ${selectedAreas.join(", ")}</p>

        <p><strong>Recommended Cameras:</strong> ${cameras}</p>

        <p><strong>Night Vision:</strong> ${night}</p>

        <p><strong>Mobile Monitoring:</strong> ${mobile}</p>

        <hr>

        <h3>Estimated Budget: ₹${total.toLocaleString("en-IN")}</h3>

        <small>
        This is an approximate demo estimate.
        Final pricing depends on site inspection and equipment.
        </small>

        <br><br>

        <button class="plan-btn" onclick="bookMyPlan()">
            Book This Plan →
        </button>

    `;

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // STORE PLAN

    localStorage.setItem("myCCTVPlan", JSON.stringify({
        property,
        floors,
        camera,
        selectedAreas,
        cameras,
        night,
        mobile,
        estimatedBudget: total
    }));

}


// BOOK PLAN

function bookMyPlan() {

    let plan = JSON.parse(localStorage.getItem("myCCTVPlan"));

    let message = `Hello, I want CCTV installation.

Property: ${plan.property}

Camera Type: ${plan.camera}

Cameras: ${plan.cameras}

Areas: ${plan.selectedAreas.join(", ")}

Estimated Budget: ₹${plan.estimatedBudget}`;

    let whatsappNumber = "919876543210";

    window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank"
    );

}

// BOOKING FORM

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("customerName").value.trim();

  let phone = document.getElementById("customerPhone").value.trim();

  let address = document.getElementById("customerAddress").value.trim();

  let service = document.getElementById("bookingService").value;

  let message = document.getElementById("customerMessage").value.trim();

  if (name.length < 3) {
    alert("Enter a valid name.");

    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert("Enter a valid 10-digit mobile number.");

    return;
  }

  let whatsappMessage = `Hello VisionGuard!

        Name: ${name}

        Phone: ${phone}

        Address: ${address}

        Service: ${service}

        Message: ${message}`;

  let whatsappNumber = "919876543210";

  let url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(url, "_blank");

  this.reset();
});

// SCROLL REVEAL ANIMATION

let observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

document
  .querySelectorAll(
    ".section-heading, .service-card, .product-card, .package-card, .amc-card, .about-box, .calculator-box, .planner-box, .booking-box",
  )
  .forEach((element) => {
    element.classList.add("reveal");

    observer.observe(element);
  });

// NAVBAR AUTO CLOSE ON MOBILE

document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    let menu = document.getElementById("navmenu");

    let collapse = bootstrap.Collapse.getInstance(menu);

    if (collapse) {
      collapse.hide();
    }
  });
});
