    document
        .getElementById("mobileMenuBtn")
        .addEventListener("click", function () {
          const nav = document.getElementById("mainNav");
          nav.classList.toggle("active");
          this.innerHTML = nav.classList.contains("active")
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
        });

      // Close mobile menu when clicking outside
      document.addEventListener("click", function (event) {
        const nav = document.getElementById("mainNav");
        const menuBtn = document.getElementById("mobileMenuBtn");
        const isClickInsideNav = nav.contains(event.target);
        const isClickOnMenuBtn = menuBtn.contains(event.target);

        if (
          nav.classList.contains("active") &&
          !isClickInsideNav &&
          !isClickOnMenuBtn
        ) {
          nav.classList.remove("active");
          menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
      });

      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", function (e) {
          e.preventDefault();

          document
            .querySelectorAll(".nav-links a")
            .forEach((a) => a.classList.remove("active"));
          this.classList.add("active");

          // Close mobile menu if open
          if (window.innerWidth <= 768) {
            document.getElementById("mainNav").classList.remove("active");
            document.getElementById("mobileMenuBtn").innerHTML =
              '<i class="fas fa-bars"></i>';
          }

          // Scroll to section
          const targetId = this.getAttribute("href");
          if (targetId !== "#") {
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
              window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: "smooth",
              });
            }
          }
        });
      });

      document
        .getElementById("exploreButton")
        .addEventListener("click", function (e) {
          e.preventDefault();

          this.classList.add("bounce");

          setTimeout(() => {
            this.classList.remove("bounce");
          }, 500);

          // Scroll to overview section
          const targetSection = document.querySelector("#overview");
          if (targetSection) {
            window.scrollTo({
              top: targetSection.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });

      document.querySelectorAll(".actor").forEach((actor) => {
        actor.addEventListener("click", function () {
          const actorType = this.getAttribute("data-actor");
          const actorInfo = document.getElementById("actorInfo");
          const actorName = document.getElementById("actorName");
          const actorDescription = document.getElementById("actorDescription");

          const actors = {
            student: {
              name: "Student",
              description:
                "Primary users who search for, borrow, and return books. They can view their borrowing history, manage reservations, and update personal information.",
            },
            librarian: {
              name: "Librarian",
              description:
                "Administrative staff who manage the library collection, process book returns, handle user accounts, and generate reports. They have elevated system permissions.",
            },
            system: {
              name: "Library Management System",
              description:
                "The backend system that processes all operations, maintains the database, handles authentication, and ensures data integrity and security.",
            },
          };

          // Update actor info display
          actorName.textContent = actors[actorType].name;
          actorDescription.textContent = actors[actorType].description;

          // Show actor info with animation
          actorInfo.style.display = "block";
          actorInfo.style.animation = "fadeIn 0.5s ease";

          // Highlight the clicked actor
          document
            .querySelectorAll(".actor")
            .forEach((a) => (a.style.opacity = "0.7"));
          this.style.opacity = "1";
          this.style.transform = "translateY(-8px)";

          // Reset after 3 seconds
          setTimeout(() => {
            document.querySelectorAll(".actor").forEach((a) => {
              a.style.opacity = "1";
              a.style.transform = "translateY(0)";
            });
            actorInfo.style.display = "none";
          }, 3000);
        });
      });

      // Use Case Selection
      document.querySelectorAll(".use-case").forEach((useCase) => {
        useCase.addEventListener("click", function () {
          // Remove active class from all use cases
          document
            .querySelectorAll(".use-case")
            .forEach((uc) => uc.classList.remove("active"));

          // Add active class to clicked use case
          this.classList.add("active");

          // Get the use case type
          const useCaseType = this.getAttribute("data-usecase");

          // Close all use case details
          document.querySelectorAll(".use-case-details").forEach((detail) => {
            detail.classList.remove("active");
          });

          // Open the corresponding use case details
          const detailId = useCaseType + "Details";
          const detailElement = document.getElementById(detailId);

          if (detailElement) {
            detailElement.classList.add("active");

            // Scroll to use cases section if not already visible
            const useCasesSection = document.getElementById("usecases");
            const rect = useCasesSection.getBoundingClientRect();
            if (rect.top < 100 || rect.bottom > window.innerHeight) {
              window.scrollTo({
                top: useCasesSection.offsetTop - 100,
                behavior: "smooth",
              });
            }
          }
        });
      });

      // Use Case Details Accordion
      document.querySelectorAll(".use-case-header").forEach((header) => {
        header.addEventListener("click", function () {
          const details = this.parentElement;
          details.classList.toggle("active");
        });
      });

      // Demo Tab Switching
      document.querySelectorAll(".demo-tab").forEach((tab) => {
        tab.addEventListener("click", function () {
          // Update active tab
          document
            .querySelectorAll(".demo-tab")
            .forEach((t) => t.classList.remove("active"));
          this.classList.add("active");

          // Get tab type
          const tabType = this.getAttribute("data-tab");

          // Show corresponding content
          document.querySelectorAll(".demo-tab-content").forEach((content) => {
            content.classList.remove("active");
          });

          const tabContent = document.getElementById(tabType + "Tab");
          if (tabContent) {
            tabContent.classList.add("active");
          }
        });
      });

      // Login Demo Simulation
      document
        .getElementById("loginBtn")
        .addEventListener("click", function () {
          const userRole = document.getElementById("userRole").value;
          const username = document.getElementById("username").value;
          const password = document.getElementById("password").value;
          const resultText = document.getElementById("resultText");
          const loginResult = document.getElementById("loginResult");

          // Validate inputs
          if (!username || !password) {
            resultText.innerHTML =
              "<strong>Error:</strong> Please enter both username and password.";
            loginResult.style.backgroundColor = "rgba(231, 76, 60, 0.1)";
            loginResult.style.borderColor = "rgba(231, 76, 60, 0.3)";
            loginResult.querySelector("h4").innerHTML =
              '<i class="fas fa-exclamation-circle"></i> Login Failed';
          } else if (password.length < 6) {
            resultText.innerHTML =
              "<strong>Error:</strong> Password must be at least 6 characters long.";
            loginResult.style.backgroundColor = "rgba(243, 156, 18, 0.1)";
            loginResult.style.borderColor = "rgba(243, 156, 18, 0.3)";
            loginResult.querySelector("h4").innerHTML =
              '<i class="fas fa-exclamation-triangle"></i> Validation Error';
          } else {
            // Successful login simulation
            const roles = {
              student: "Student",
              librarian: "Librarian",
              admin: "Administrator",
            };

            const roleDescriptions = {
              student:
                "search for books, view your borrowing history, and manage your account.",
              librarian:
                "manage the library collection, process book returns, and generate reports.",
              admin:
                "configure system settings, manage all user accounts, and access administrative functions.",
            };

            resultText.innerHTML = `Welcome back! You have successfully logged into the Library Management System as a <strong>${roles[userRole]}</strong>. You now have access to ${roleDescriptions[userRole]}`;

            loginResult.style.backgroundColor = "rgba(39, 174, 96, 0.1)";
            loginResult.style.borderColor = "rgba(39, 174, 96, 0.3)";
            loginResult.querySelector("h4").innerHTML =
              '<i class="fas fa-check-circle"></i> Login Successful!';
          }

          // Show result with animation
          loginResult.classList.add("active");

          // Hide result after 8 seconds
          setTimeout(() => {
            loginResult.classList.remove("active");
          }, 8000);
        });

      // Animation on Scroll
      function animateOnScroll() {
        const elements = document.querySelectorAll(".animate-on-scroll");

        elements.forEach((element) => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;

          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add("visible");
          }
        });
      }

      // Initial call to animate elements in view
      animateOnScroll();

      // Listen for scroll events
      window.addEventListener("scroll", animateOnScroll);

      // Draw connection lines for use case diagram
      function drawConnections() {
        const connectionsContainer = document.querySelector(".connections");
        if (!connectionsContainer) return;

        // Clear existing connections
        connectionsContainer.innerHTML = "";

        // Define connections between actors and use cases
        const connections = [
          { from: "student", to: "login", color: "var(--primary)" },
          { from: "student", to: "search", color: "var(--primary)" },
          { from: "student", to: "borrow", color: "var(--primary)" },
          { from: "student", to: "return", color: "var(--primary)" },
          { from: "librarian", to: "login", color: "var(--secondary)" },
          { from: "librarian", to: "manage", color: "var(--secondary)" },
          { from: "system", to: "login", color: "var(--accent)" },
          { from: "system", to: "search", color: "var(--accent)" },
          { from: "system", to: "borrow", color: "var(--accent)" },
          { from: "system", to: "return", color: "var(--accent)" },
          { from: "system", to: "manage", color: "var(--accent)" },
        ];

        // Create connection lines
        connections.forEach((conn) => {
          const fromElement = document.querySelector(`.actor.${conn.from}`);
          const toElement = document.querySelector(`.use-case.${conn.to}`);

          if (fromElement && toElement) {
            const fromRect = fromElement.getBoundingClientRect();
            const toRect = toElement.getBoundingClientRect();
            const containerRect = connectionsContainer.getBoundingClientRect();

            const fromX =
              fromRect.left + fromRect.width / 2 - containerRect.left;
            const fromY =
              fromRect.top + fromRect.height / 2 - containerRect.top;
            const toX = toRect.left + toRect.width / 2 - containerRect.left;
            const toY = toRect.top + toRect.height / 2 - containerRect.top;

            // Calculate distance and angle
            const distance = Math.sqrt(
              Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2)
            );
            const angle =
              Math.atan2(toY - fromY, toX - fromX) * (180 / Math.PI);

            // Create line element
            const line = document.createElement("div");
            line.className = "connection";
            line.style.width = `${distance}px`;
            line.style.left = `${fromX}px`;
            line.style.top = `${fromY}px`;
            line.style.transform = `rotate(${angle}deg)`;
            line.style.backgroundColor = conn.color;
            line.style.opacity = "0.3";

            connectionsContainer.appendChild(line);
          }
        });
      }

      // Draw connections after page loads and on resize
      window.addEventListener("load", function () {
        drawConnections();

        // Set current year in footer
        const currentYear = new Date().getFullYear();
        document.getElementById("currentYear").textContent = currentYear;

        // REMOVED: The code that was automatically clicking the first use case
        // This was causing the page to scroll to the use case section on load
      });

      window.addEventListener("resize", drawConnections);

      // Initialize the page
      document.addEventListener("DOMContentLoaded", function () {
        // Set active navigation based on scroll position
        function setActiveNav() {
          const sections = document.querySelectorAll("section");
          const navLinks = document.querySelectorAll(".nav-links a");

          let current = "";
          sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 100) {
              current = section.getAttribute("id");
            }
          });

          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
              link.classList.add("active");
            }
          });
        }

        window.addEventListener("scroll", setActiveNav);
        setActiveNav(); // Initial call
      });
  