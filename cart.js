// Yogo Fusion - Cart JavaScript

// Cart object to manage shopping cart functionality
const YogoCart = {
    // Cart items array
    items: [],
    
    // Initialize cart
    init: function() {
        this.loadCart();
        this.updateCartDisplay();
        this.setupEventListeners();
    },
    
    // Load cart from localStorage
    loadCart: function() {
        const savedCart = localStorage.getItem('yogoFusionCart');
        this.items = savedCart ? JSON.parse(savedCart) : [];
    },
    
    // Save cart to localStorage
    saveCart: function() {
        localStorage.setItem('yogoFusionCart', JSON.stringify(this.items));
    },
    
    // Add item to cart
    addItem: function(product) {
        // Check if product already exists in cart
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            // Increase quantity if product already in cart
            existingItem.quantity += product.quantity || 1;
        } else {
            // Add new item with quantity
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: product.quantity || 1
            });
        }
        
        // Save and update cart
        this.saveCart();
        this.updateCartDisplay();
        this.showNotification(`${product.name} added to cart!`);
    },
    
    // Remove item from cart
    removeItem: function(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
        this.updateCartDisplay();
    },
    
    // Update item quantity
    updateQuantity: function(id, quantity) {
        const item = this.items.find(item => item.id === id);
        
        if (item) {
            item.quantity = quantity;
            
            // Remove item if quantity is 0
            if (quantity <= 0) {
                this.removeItem(id);
                return;
            }
            
            this.saveCart();
            this.updateCartDisplay();
        }
    },
    
    // Clear entire cart
    clearCart: function() {
        this.items = [];
        this.saveCart();
        this.updateCartDisplay();
    },
    
    // Calculate cart total
    calculateTotal: function() {
        return this.items.reduce((total, item) => {
            const price = parseFloat(item.price.replace('$', ''));
            return total + (price * item.quantity);
        }, 0);
    },
    
    // Count total items in cart
    countItems: function() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },
    
    // Update cart display (count, dropdown, etc)
    updateCartDisplay: function() {
        // Update cart count badge
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const count = this.countItems();
            cartCount.textContent = count;
            
            if (count > 0) {
                cartCount.style.display = 'flex';
            } else {
                cartCount.style.display = 'none';
            }
        }
        
        // Update cart dropdown if it exists
        this.updateCartDropdown();
    },
    
    // Update cart dropdown content
    updateCartDropdown: function() {
        const cartDropdown = document.querySelector('.cart-dropdown');
        if (!cartDropdown) return;
        
        const cartItems = cartDropdown.querySelector('.cart-dropdown-items');
        const cartTotal = cartDropdown.querySelector('.cart-dropdown-total');
        
        // Clear current items
        cartItems.innerHTML = '';
        
        if (this.items.length === 0) {
            // Show empty cart message
            cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
            cartTotal.textContent = 'Total: $0.00';
        } else {
            // Add each item to dropdown
            this.items.forEach(item => {
                const itemPrice = parseFloat(item.price.replace('$', ''));
                const itemTotal = (itemPrice * item.quantity).toFixed(2);
                
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-dropdown-item');
                itemElement.innerHTML = `
                    <div class="item-image">
                        <img src="${item.image || 'images/products/default.jpg'}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${item.price} x ${item.quantity}</p>
                    </div>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                `;
                
                cartItems.appendChild(itemElement);
            });
            
            // Update total
            const total = this.calculateTotal().toFixed(2);
            cartTotal.textContent = `Total: $${total}`;
        }
    },
    
    // Show cart modal
    showCartModal: function() {
        // Create modal container
        const modalContainer = document.createElement('div');
        modalContainer.classList.add('modal-container');
        
        // Create modal content
        let modalHTML = `
            <div class="cart-modal">
                <div class="cart-modal-content">
                    <div class="cart-modal-header">
                        <h3>Your Cart</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div class="cart-modal-body">
        `;
        
        if (this.items.length === 0) {
            modalHTML += `<p class="empty-cart">Your cart is empty</p>`;
        } else {
            modalHTML += `<div class="cart-items">`;
            
            this.items.forEach(item => {
                const itemPrice = parseFloat(item.price.replace('$', ''));
                const itemTotal = (itemPrice * item.quantity).toFixed(2);
                
                modalHTML += `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="item-image">
                            <img src="${item.image || 'images/products/default.jpg'}" alt="${item.name}">
                        </div>
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p class="item-price">${item.price}</p>
                        </div>
                        <div class="item-quantity">
                            <button class="quantity-btn decrease">-</button>
                            <input type="number" value="${item.quantity}" min="1" class="quantity-input">
                            <button class="quantity-btn increase">+</button>
                        </div>
                        <div class="item-total">$${itemTotal}</div>
                        <button class="remove-item">&times;</button>
                    </div>
                `;
            });
            
            modalHTML += `</div>`;
            
            // Add cart summary
            const total = this.calculateTotal().toFixed(2);
            modalHTML += `
                <div class="cart-summary">
                    <div class="cart-total">
                        <span>Total:</span>
                        <span>$${total}</span>
                    </div>
                </div>
            `;
        }
        
        modalHTML += `
                    </div>
                    <div class="cart-modal-footer">
                        <button class="btn continue-shopping">Continue Shopping</button>
                        ${this.items.length > 0 ? '<button class="btn checkout">Proceed to Checkout</button>' : ''}
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to body
        modalContainer.innerHTML = modalHTML;
        document.body.appendChild(modalContainer);
        
        // Add event listeners
        this.setupModalEventListeners(modalContainer);
    },
    
    // Setup event listeners for cart modal
    setupModalEventListeners: function(modalContainer) {
        // Close modal
        const closeBtn = modalContainer.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modalContainer);
        });
        
        // Continue shopping
        const continueBtn = modalContainer.querySelector('.continue-shopping');
        continueBtn.addEventListener('click', () => {
            document.body.removeChild(modalContainer);
        });
        
        // Checkout button
        const checkoutBtn = modalContainer.querySelector('.checkout');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                window.location.href = 'checkout.html';
            });
        }
        
        // Quantity buttons
        const decreaseBtns = modalContainer.querySelectorAll('.quantity-btn.decrease');
        const increaseBtns = modalContainer.querySelectorAll('.quantity-btn.increase');
        const quantityInputs = modalContainer.querySelectorAll('.quantity-input');
        const removeButtons = modalContainer.querySelectorAll('.remove-item');
        
        // Decrease quantity
        decreaseBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.cart-item');
                const id = item.dataset.id;
                const input = item.querySelector('.quantity-input');
                let quantity = parseInt(input.value) - 1;
                
                if (quantity < 1) quantity = 1;
                input.value = quantity;
                
                // Update cart
                this.updateQuantity(id, quantity);
                
                // Update modal without closing it
                this.updateModalItemDisplay(item, id, quantity);
            });
        });
        
        // Increase quantity
        increaseBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.cart-item');
                const id = item.dataset.id;
                const input = item.querySelector('.quantity-input');
                let quantity = parseInt(input.value) + 1;
                input.value = quantity;
                
                // Update cart
                this.updateQuantity(id, quantity);
                
                // Update modal without closing it
                this.updateModalItemDisplay(item, id, quantity);
            });
        });
        
        // Quantity input change
        quantityInputs.forEach(input => {
            input.addEventListener('change', () => {
                const item = input.closest('.cart-item');
                const id = item.dataset.id;
                let quantity = parseInt(input.value);
                
                if (isNaN(quantity) || quantity < 1) {
                    quantity = 1;
                    input.value = 1;
                }
                
                // Update cart
                this.updateQuantity(id, quantity);
                
                // Update modal without closing it
                this.updateModalItemDisplay(item, id, quantity);
            });
        });
        
        // Remove item
        removeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const item = button.closest('.cart-item');
                const id = item.dataset.id;
                
                // Remove from cart
                this.removeItem(id);
                
                // Update modal
                document.body.removeChild(modalContainer);
                if (this.items.length > 0) {
                    this.showCartModal();
                }
            });
        });
    },
    
    // Update a specific item in the modal
    updateModalItemDisplay: function(itemElement, id, quantity) {
        const item = this.items.find(item => item.id === id);
        if (!item) return;
        
        const itemPrice = parseFloat(item.price.replace('$', ''));
        const itemTotal = (itemPrice * quantity).toFixed(2);
        
        // Update item total
        const totalElement = itemElement.querySelector('.item-total');
        if (totalElement) {
            totalElement.textContent = `$${itemTotal}`;
        }
        
        // Update cart summary
        const cartTotal = document.querySelector('.cart-total span:last-child');
        if (cartTotal) {
            const total = this.calculateTotal().toFixed(2);
            cartTotal.textContent = `$${total}`;
        }
    },
    
    // Setup global event listeners
    setupEventListeners: function() {
        // Cart icon click
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', (e) => {
                e.preventDefault();
                this.showCartModal();
            });
        }
        
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.add-to-cart') || e.target.closest('.add-to-cart')) {
                e.preventDefault();
                
                const button = e.target.matches('.add-to-cart') ? e.target : e.target.closest('.add-to-cart');
                const productCard = button.closest('.product-card');
                
                if (productCard) {
                    const product = {
                        id: productCard.dataset.id,
                        name: productCard.querySelector('h3').textContent,
                        price: productCard.querySelector('.product-price').textContent,
                        image: productCard.querySelector('img').src,
                        quantity: 1
                    };
                    
                    this.addItem(product);
                }
            }
        });
    },
    
    // Show notification
    showNotification: function(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.classList.add('notification');
        notification.textContent = message;
        
        // Add to body
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    },
    
    // Process checkout
    checkout: function() {
        // In a real implementation, this would handle the checkout process
        // For now, just redirect to checkout page
        window.location.href = 'checkout.html';
    }
};

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    YogoCart.init();
});