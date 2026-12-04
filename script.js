
// =========================================
// SECTION 1: WAIT FOR HTML TO LOAD
// Makes sure HTML elements exist before JS runs
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // SECTION 2: MENU CATEGORY FILTER
    // Allows customers to select a drink category
    // =========================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get selected category
            const selectedCategory = button.dataset.filter;

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Highlight selected button
            button.classList.add("active");

            // Show or hide product cards
            productCards.forEach(function (card) {

                const productCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === productCategory
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });


    // =========================================
    // SECTION 3: MOBILE NAVIGATION
    // Opens and closes the navigation on phones
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });

        // Close mobile menu after clicking a link
        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navbar.classList.remove("active");
            });

        });

    }


    // =========================================
    // SECTION 4: AUTOMATIC COPYRIGHT YEAR
    // Updates the year without manual editing
    // =========================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================================
    // SECTION 5: BACK TO TOP BUTTON
    // Displays the button after scrolling down
    // =========================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (!backToTop) return;

        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    // Scroll to top when clicked
    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =========================================
    // SECTION 6: PRODUCT CARD ANIMATION
    // Reveals product cards when they appear
    // on the screen while scrolling
    // =========================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        productCards.forEach(function (card) {
            observer.observe(card);
        });

    }


    // =========================================
    // SECTION 7: SHOPPING CART SYSTEM
    // Add to cart, update quantities, remove items
    // =========================================

    // Cart data stored in an array
    var cart = [];

    // Get all cart-related elements
    var addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    var cartFloatingBtn = document.getElementById("cartFloatingBtn");
    var cartCountDisplay = document.getElementById("cartCount");
    var orderModal = document.getElementById("orderModal");
    var closeModalBtn = document.getElementById("closeModal");
    var cartItemsContainer = document.getElementById("cartItems");
    var cartTotalDisplay = document.getElementById("cartTotal");
    var orderForm = document.getElementById("orderForm");
    var placeOrderBtn = document.getElementById("placeOrderBtn");
    var successModal = document.getElementById("successModal");
    var closeSuccessBtn = document.getElementById("closeSuccessModal");
    var orderSummary = document.getElementById("orderSummary");


    // --- Add to Cart button click ---
    addToCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            var productName = button.dataset.name;
            var productPrice = parseInt(button.dataset.price);

            // Check if product already in cart
            var existingItem = null;
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].name === productName) {
                    existingItem = cart[i];
                    break;
                }
            }

            if (existingItem) {
                // Increase quantity
                existingItem.quantity += 1;
            } else {
                // Add new item to cart
                cart.push({
                    name: productName,
                    price: productPrice,
                    quantity: 1
                });
            }

            // Show "Added!" feedback on button
            button.textContent = "✓ Added!";
            button.classList.add("added");

            setTimeout(function () {
                button.textContent = "🛒 Add to Cart";
                button.classList.remove("added");
            }, 1000);

            // Update the cart display
            updateCartDisplay();

        });

    });


    // --- Update cart count badge and enable/disable order button ---
    function updateCartDisplay() {

        var totalItems = 0;
        for (var i = 0; i < cart.length; i++) {
            totalItems += cart[i].quantity;
        }

        // Update floating cart badge
        cartCountDisplay.textContent = totalItems;
        if (totalItems > 0) {
            cartCountDisplay.classList.remove("hide");
        } else {
            cartCountDisplay.classList.add("hide");
        }

        // Enable or disable place order button
        if (totalItems > 0) {
            placeOrderBtn.disabled = false;
        } else {
            placeOrderBtn.disabled = true;
        }

    }


    // --- Render cart items inside the modal ---
    function renderCartItems() {

        // Clear old content
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
            cartTotalDisplay.textContent = "KHR 0";
            document.querySelectorAll(".qr-live-total").forEach(function (el) {
                el.textContent = "KHR 0";
            });
            placeOrderBtn.disabled = true;
            return;
        }

        var grandTotal = 0;

        for (var i = 0; i < cart.length; i++) {

            var item = cart[i];
            var itemTotal = item.price * item.quantity;
            grandTotal += itemTotal;

            // Create cart item row
            var row = document.createElement("div");
            row.className = "cart-item";

            row.innerHTML =
                '<div class="cart-item-info">' +
                '    <h4>' + item.name + '</h4>' +
                '    <span>KHR ' + formatPrice(item.price) + ' × ' + item.quantity + ' = KHR ' + formatPrice(itemTotal) + '</span>' +
                '</div>' +
                '<div class="cart-item-controls">' +
                '    <button class="cart-minus" data-index="' + i + '">−</button>' +
                '    <span>' + item.quantity + '</span>' +
                '    <button class="cart-plus" data-index="' + i + '">+</button>' +
                '</div>' +
                '<button class="cart-item-remove" data-index="' + i + '" title="Remove">🗑</button>';

            cartItemsContainer.appendChild(row);

        }

        // Update total price
        var formattedTotal = "KHR " + formatPrice(grandTotal);
        cartTotalDisplay.textContent = formattedTotal;
        document.querySelectorAll(".qr-live-total").forEach(function (el) {
            el.textContent = formattedTotal;
        });

        // Attach event listeners to + - remove buttons
        var minusButtons = cartItemsContainer.querySelectorAll(".cart-minus");
        var plusButtons = cartItemsContainer.querySelectorAll(".cart-plus");
        var removeButtons = cartItemsContainer.querySelectorAll(".cart-item-remove");

        minusButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var index = parseInt(btn.dataset.index);
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                } else {
                    cart.splice(index, 1);
                }
                updateCartDisplay();
                renderCartItems();
            });
        });

        plusButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var index = parseInt(btn.dataset.index);
                cart[index].quantity += 1;
                updateCartDisplay();
                renderCartItems();
            });
        });

        removeButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var index = parseInt(btn.dataset.index);
                cart.splice(index, 1);
                updateCartDisplay();
                renderCartItems();
            });
        });

    }


    // --- Format price with commas (e.g. 4500 → "4,500") ---
    function formatPrice(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }


    // --- Open cart modal ---
    cartFloatingBtn.addEventListener("click", function () {
        renderCartItems();
        orderModal.classList.add("active");
    });


    // --- Close cart modal ---
    closeModalBtn.addEventListener("click", function () {
        orderModal.classList.remove("active");
    });

    // Close modal when clicking outside
    orderModal.addEventListener("click", function (e) {
        if (e.target === orderModal) {
            orderModal.classList.remove("active");
        }
    });
    // =========================================
    // SECTION 8: QR PAYMENT & PAYMENT METHOD SELECTION
    // Shows real QR code directly under each payment option
    // =========================================

    var qrContainers = {
        cash: document.getElementById("qrUnderCash"),
        qr_aba: document.getElementById("qrUnderAba"),
        qr_acleda: document.getElementById("qrUnderAcleda"),
        qr_bakong: document.getElementById("qrUnderBakong")
    };

    function showSelectedPaymentQR(method) {
        // Hide all QR sections
        for (var key in qrContainers) {
            if (qrContainers[key]) {
                qrContainers[key].style.display = "none";
            }
        }
        // Show the chosen one
        if (qrContainers[method]) {
            qrContainers[method].style.display = "block";
        }
    }

    // Listen to changes on payment method radio buttons
    document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
        radio.addEventListener("change", function () {
            showSelectedPaymentQR(radio.value);
        });
    });

    // Copy Account Number button handler
    document.querySelectorAll(".copy-btn").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            var textToCopy = btn.dataset.copy;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy).then(function () {
                    showCopyFeedback(btn);
                }).catch(function () {
                    fallbackCopy(textToCopy, btn);
                });
            } else {
                fallbackCopy(textToCopy, btn);
            }
        });
    });

    function showCopyFeedback(button) {
        var originalText = button.textContent;
        button.textContent = "✓ Copied!";
        button.classList.add("copied");
        setTimeout(function () {
            button.textContent = originalText;
            button.classList.remove("copied");
        }, 1500);
    }

    function fallbackCopy(text, button) {
        var tempInput = document.createElement("input");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showCopyFeedback(button);
    }

    // Zoom QR code modal
    var qrPreviewModal = document.getElementById("qrPreviewModal");
    var qrPreviewImg = document.getElementById("qrPreviewImg");
    var qrPreviewTitle = document.getElementById("qrPreviewTitle");
    var qrPreviewAmount = document.getElementById("qrPreviewAmount");
    var closeQrPreview = document.getElementById("closeQrPreview");
    var closeQrPreviewBtn = document.getElementById("closeQrPreviewBtn");

    document.querySelectorAll(".qr-real-img").forEach(function (img) {
        img.addEventListener("click", function () {
            if (!qrPreviewModal) return;
            qrPreviewImg.src = img.src;
            qrPreviewTitle.textContent = img.dataset.title || "QR Payment";
            qrPreviewAmount.textContent = cartTotalDisplay.textContent || "KHR 0";
            qrPreviewModal.classList.add("active");
        });
    });

    if (closeQrPreview) {
        closeQrPreview.addEventListener("click", function () {
            qrPreviewModal.classList.remove("active");
        });
    }

    if (closeQrPreviewBtn) {
        closeQrPreviewBtn.addEventListener("click", function () {
            qrPreviewModal.classList.remove("active");
        });
    }

    if (qrPreviewModal) {
        qrPreviewModal.addEventListener("click", function (e) {
            if (e.target === qrPreviewModal) {
                qrPreviewModal.classList.remove("active");
            }
        });
    }


    // =========================================
    // SECTION 9: PLACE ORDER & CONFIRMATION
    // Submits form, shows summary with payment details
    // =========================================

    orderForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (cart.length === 0) return;

        // Get form data
        var customerName = document.getElementById("customerName").value;
        var customerPhone = document.getElementById("customerPhone").value;
        var customerAddress = document.getElementById("customerAddress").value;
        var orderNote = document.getElementById("orderNote").value;

        // Get selected payment method
        var selectedRadio = document.querySelector('input[name="paymentMethod"]:checked');
        var paymentVal = selectedRadio ? selectedRadio.value : "cash";

        var paymentLabels = {
            cash: "💵 Cash on Delivery",
            qr_aba: "🏦 ABA QR Pay (KHQR)",
            qr_acleda: "🏧 ACLEDA QR Pay (KHQR)",
            qr_bakong: "📱 Bakong KHQR"
        };
        var paymentDisplay = paymentLabels[paymentVal] || "Cash on Delivery";

        // ---- NEW: send the order to PHP so it is saved in MySQL ----
        placeOrderBtn.disabled = true;

        fetch("save_order.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: customerName,
                phone: customerPhone,
                address: customerAddress,
                note: orderNote,
                payment: paymentVal,
                items: cart
            })
        })
            .then(function (response) {
                return response.json();
            })
            .then(function (result) {
                if (result.ok) {
                    showOrderConfirmation();
                } else {
                    alert(result.error || "Could not save your order. Please try again.");
                    updateCartDisplay();
                }
            })
            .catch(function () {
                alert("Could not connect to the server. Please try again.");
                updateCartDisplay();
            });

        return;

        // Your original code (summary + success message) runs after the order is saved
        function showOrderConfirmation() {

        // Build order summary
        var summaryHTML = "<strong>Customer:</strong> " + customerName + "<br>";
        summaryHTML += "<strong>Phone:</strong> " + customerPhone + "<br>";
        summaryHTML += "<strong>Address:</strong> " + customerAddress + "<br>";
        summaryHTML += "<strong>Payment:</strong> <span style='color:#087cff; font-weight:700;'>" + paymentDisplay + "</span><br>";

        if (paymentVal !== "cash") {
            summaryHTML += "<small style='color:#27ae60; font-weight:600;'>✓ Paid via QR Code</small><br>";
        }

        if (orderNote) {
            summaryHTML += "<strong>Note:</strong> " + orderNote + "<br>";
        }

        summaryHTML += "<br><strong>Items Ordered:</strong><br>";

        var grandTotal = 0;
        for (var i = 0; i < cart.length; i++) {
            var itemTotal = cart[i].price * cart[i].quantity;
            grandTotal += itemTotal;
            summaryHTML += "• " + cart[i].name + " × " + cart[i].quantity + " — KHR " + formatPrice(itemTotal) + "<br>";
        }

        summaryHTML += "<br><strong style='font-size:14px; color:#087cff;'>Total: KHR " + formatPrice(grandTotal) + "</strong>";

        // Show success modal
        orderSummary.innerHTML = summaryHTML;
        orderModal.classList.remove("active");
        successModal.classList.add("active");

        // Clear cart and form
        cart = [];
        updateCartDisplay();
        orderForm.reset();

        // Reset payment selection back to cash default
        showSelectedPaymentQR("cash");

        }

    });


    // --- Close success modal ---
    closeSuccessBtn.addEventListener("click", function () {
        successModal.classList.remove("active");
    });

    successModal.addEventListener("click", function (e) {
        if (e.target === successModal) {
            successModal.classList.remove("active");
        }
    });

    // =========================================
    // SECTION 10: LOGIN / REGISTER (NEW)
    // Login & register form using localStorage (demo)
    // Auto-fills the order form when logged in
    // =========================================

    var authModal = document.getElementById("authModal");
    var openAuthBtn = document.getElementById("openAuth");
    var closeAuthBtn = document.getElementById("closeAuth");
    var authTabs = document.querySelectorAll(".auth-tab");
    var loginForm = document.getElementById("loginForm");
    var registerForm = document.getElementById("registerForm");

    function getUsers() {
        return JSON.parse(localStorage.getItem("bc_users") || "[]");
    }

    function saveUsers(users) {
        localStorage.setItem("bc_users", JSON.stringify(users));
    }

    function getCurrentUser() {
        return JSON.parse(localStorage.getItem("bc_current") || "null");
    }

    // --- Open / close login modal ---
    function openAuthModal() {
        authModal.classList.add("open");
    }

    function closeAuthModal() {
        authModal.classList.remove("open");
    }

    openAuthBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (getCurrentUser()) {
            if (confirm("Do you want to logout?")) {
                logoutUser();
            }
        } else {
            openAuthModal();
        }
    });

    closeAuthBtn.addEventListener("click", closeAuthModal);

    authModal.addEventListener("click", function (e) {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });

    // --- Switch between Login and Register tabs ---
    authTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            authTabs.forEach(function (t) {
                t.classList.remove("active");
            });
            tab.classList.add("active");

            var isLogin = tab.dataset.tab === "login";
            loginForm.style.display = isLogin ? "block" : "none";
            registerForm.style.display = isLogin ? "none" : "block";
        });
    });

    // --- Register ---
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var msg = document.getElementById("registerMsg");
        var name = document.getElementById("regName").value.trim();
        var phone = document.getElementById("regPhone").value.trim();
        var pass = document.getElementById("regPassword").value;
        var confirmPass = document.getElementById("regConfirm").value;

        msg.className = "auth-msg";

        if (pass !== confirmPass) {
            msg.textContent = "Passwords do not match.";
            return;
        }

        var users = getUsers();
        for (var i = 0; i < users.length; i++) {
            if (users[i].phone === phone) {
                msg.textContent = "This phone number is already registered.";
                return;
            }
        }

        users.push({ name: name, phone: phone, pass: pass });
        saveUsers(users);

        msg.classList.add("ok");
        msg.textContent = "Account created! Please login.";
        registerForm.reset();

        setTimeout(function () {
            msg.textContent = "";
            document.querySelector('.auth-tab[data-tab="login"]').click();
        }, 800);
    });

    // --- Login ---
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var msg = document.getElementById("loginMsg");
        var phone = document.getElementById("loginPhone").value.trim();
        var pass = document.getElementById("loginPassword").value;

        var users = getUsers();
        var foundUser = null;
        for (var i = 0; i < users.length; i++) {
            if (users[i].phone === phone && users[i].pass === pass) {
                foundUser = users[i];
                break;
            }
        }

        if (!foundUser) {
            msg.textContent = "Wrong phone number or password.";
            return;
        }

        localStorage.setItem("bc_current", JSON.stringify(foundUser));
        loginForm.reset();
        msg.textContent = "";
        closeAuthModal();
        updateAuthUI();
    });

    // --- Logout ---
    function logoutUser() {
        localStorage.removeItem("bc_current");
        updateAuthUI();
    }

    // --- Update login button text + auto-fill order form ---
    function updateAuthUI() {
        var user = getCurrentUser();
        openAuthBtn.textContent = user ? "👤 " + user.name : "👤 Login";

        var nameInput = document.getElementById("customerName");
        var phoneInput = document.getElementById("customerPhone");

        if (user && nameInput && phoneInput) {
            nameInput.value = user.name;
            phoneInput.value = user.phone;
        }
    }

    // After the order form is reset (after placing an order), fill it again
    orderForm.addEventListener("reset", function () {
        setTimeout(updateAuthUI, 0);
    });

    updateAuthUI();


});
