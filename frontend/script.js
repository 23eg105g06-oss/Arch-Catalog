document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const designs = [
        { id: 1, name: 'Minimalist Haven', category: 'Living Room', image: 'https://i.pinimg.com/originals/33/bc/fa/33bcfa4a381d0000eac00d551e6acc1e.jpg', materials: 'Oak Wood Flooring, Concrete Walls, Linen Curtains', dimensions: '20ft x 15ft', cost: 'Rs.155,000' },
        { id: 2, name: 'Urban Chic Lounge', category: 'Living Room',image:'https://i.pinimg.com/1200x/32/0c/24/320c24b919b7e8e00cc2647414d396bf.jpg', materials: 'Exposed Brick, Polished Metal Accents, Leather Sofa', dimensions: '18ft x 16ft', cost: 'Rs.220,000' },
        { id: 3, name: 'Serene Slumber', category: 'Bedroom', image: 'https://i.pinimg.com/736x/ec/1f/b7/ec1fb738b1e9f11c8db4c8af706a1e0f.jpg', materials: 'Plush Carpeting, Mahogany Bed Frame, Silk Sheets', dimensions: '14ft x 14ft', cost: 'Rs.125,500' },
        { id: 4, name: 'Modern Culinary Hub', category: 'Kitchen', image: 'https://i.pinimg.com/1200x/80/d5/93/80d593ec06a9966dbcf50ba89587fa72.jpg', materials: 'Quartz Countertops, Stainless Steel Appliances, Maple Cabinets', dimensions: '12ft x 10ft', cost: 'Rs.288,000' },
        { id: 5, name: 'Spa Retreat', category: 'Washroom', image: 'https://i.pinimg.com/1200x/0b/0f/7e/0b0f7ee3e1a18b36425f5807642c2cc1.jpg', materials: 'Marble Tiles, Glass Shower, Teak Wood Vanity', dimensions: '8ft x 10ft', cost: 'Rs.180,000' },
        { id: 6, name: 'Sky Garden Oasis', category: 'Balcony', image: 'https://i.pinimg.com/1200x/23/be/a7/23bea7de8c74a3589159edf512db318e.jpg', materials: 'Composite Decking, Vertical Garden Panels, Wrought Iron Railing', dimensions: '15ft x 6ft', cost: 'Rs.40,000' },
        { id: 7, name: 'Lush Paradise', category: 'Garden', image: 'https://i.pinimg.com/1200x/e7/d9/d5/e7d9d5aba4d413845f5d0b2aff1ee990.jpg', materials: 'Natural Stone Path, Perennial Flowers, Oak Bench', dimensions: '40ft x 30ft', cost: 'Rs.35,000' },
        { id: 8, name: 'Ergonomic Workstation', category: 'Furniture', image: 'https://i.pinimg.com/736x/1d/b5/d3/1db5d3c964425410712d2994b4c023a0.jpg', materials: 'Solid Walnut Desk, Ergonomic Mesh Chair', dimensions: 'Desk: 60in x 30in', cost: 'Rs.2,500' },
        { id: 9, name: 'Contemporary Villa', category: 'Building', image: 'https://i.pinimg.com/736x/03/14/ea/0314ea771447c2439acbdf0c7271cdb0.jpg', materials: 'Stucco Exterior, Large Glass Windows, Steel Beams', dimensions: '4000 sq ft', cost: 'Rs.650,000' },
        { id: 10, name: 'Rustic Farmhouse', category: 'Building', image: 'https://i.pinimg.com/736x/ac/4b/f6/ac4bf6ed0757a309eba1b6848a0e5798.jpg', materials: 'Reclaimed Wood Siding, Stone Foundation, Metal Roof', dimensions: '3200 sq ft', cost: 'Rs.575,000' },
        { id: 11, name: 'Chef\'s Dream Kitchen', category: 'Kitchen', image: 'https://i.pinimg.com/1200x/b6/1a/a2/b61aa231c95dad5bc33431e5243352db.jpg', materials: 'Granite Island, Gas Range, Subway Tile Backsplash', dimensions: '15ft x 13ft', cost: 'Rs.45,000' },
        { id: 12, name: 'Bohemian Dream Loft', category: 'Bedroom', image: 'https://i.pinimg.com/1200x/88/46/e1/8846e16d4307748f3d2fa86e59c4c5c4.jpg', materials: 'Reclaimed Wood Headboard, Macrame Wall Hangings, Bamboo Flooring', dimensions: '16ft x 15ft', cost: 'Rs.17,000' }
    ];

    // --- STATE MANAGEMENT (Simulated) ---
    let userCarts = {}; // Using an object to store carts for different "users"
    let userQueries = [];
    let currentUserId = 'user_123'; // Simulate a logged-in user

    // --- DOM SELECTORS ---
    const catalogueGrid = document.getElementById('catalogue-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modals = document.querySelectorAll('.modal-overlay');
    const closeButtons = document.querySelectorAll('.close-modal-btn');
    const cartCountElement = document.getElementById('cart-count');

    // --- RENDER FUNCTIONS ---
    const renderDesigns = (filter = 'all') => {
        catalogueGrid.innerHTML = '';
        const filteredDesigns = filter === 'all' 
            ? designs 
            : designs.filter(design => design.category === filter);

        if (filteredDesigns.length === 0) {
            catalogueGrid.innerHTML = `<p class="text-center text-gray-500 col-span-full">No designs found for this category.</p>`;
            return;
        }

        filteredDesigns.forEach(design => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105';
            card.innerHTML = `
                <img src="${design.image}" alt="${design.name}" class="w-full h-48 object-cover">
                <div class="p-4">
                    <h3 class="text-lg font-semibold">${design.name}</h3>
                    <p class="text-sm text-gray-500 mb-2">${design.category}</p>
                    <p class="text-lg font-bold text-gray-800 mb-4">${design.cost}</p>
                    <div class="flex justify-between items-center">
                        <button class="view-details-btn text-sm text-blue-600 hover:underline" data-id="${design.id}">View Details</button>
                        <button class="add-to-cart-btn bg-blue-100 text-blue-700 px-3 py-1 text-sm rounded-full hover:bg-blue-200" data-id="${design.id}">Add to list</button>
                    </div>
                </div>
            `;
            catalogueGrid.appendChild(card);
        });

        // Re-attach event listeners after rendering
        attachCardEventListeners();
    };
    
    const showDetailsModal = (designId) => {
        const design = designs.find(d => d.id == designId);
        if (!design) return;

        const modalContent = document.getElementById('details-modal-content');
        modalContent.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <h2 class="text-2xl font-bold">${design.name}</h2>
                <button class="close-modal-btn text-gray-500 hover:text-gray-800">&times;</button>
            </div>
            <img src="${design.image}" alt="${design.name}" class="w-full h-64 object-cover rounded-lg mb-4">
            <div class="space-y-3">
                <p><strong class="font-medium text-gray-800">Category:</strong> <span class="text-gray-600">${design.category}</span></p>
                <p><strong class="font-medium text-gray-800">Estimated Cost:</strong> <span class="text-gray-600 font-semibold">${design.cost}</span></p>
                <p><strong class="font-medium text-gray-800">Materials Used:</strong> <span class="text-gray-600">${design.materials}</span></p>
                <p><strong class="font-medium text-gray-800">Dimensions:</strong> <span class="text-gray-600">${design.dimensions}</span></p>
            </div>
            <button class="add-to-cart-btn mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg" data-id="${design.id}">Add to My Selections</button>
        `;
        document.getElementById('details-modal').classList.add('active');

        // Attach listeners for buttons inside the modal
        modalContent.querySelector('.close-modal-btn').addEventListener('click', () => document.getElementById('details-modal').classList.remove('active'));
        modalContent.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
             addToCart(e.target.dataset.id);
             document.getElementById('details-modal').classList.remove('active');
        });
    };

    const updateCartCount = () => {
        const cart = userCarts[currentUserId] || [];
        cartCountElement.textContent = cart.length;
    };

    const showToast = (message) => {
        const toast = document.getElementById('toast-notification');
        toast.textContent = message;
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
        }, 3000);
    };

    // --- EVENT HANDLERS ---
    const handleFilterClick = (e) => {
        if (!e.target.classList.contains('filter-btn')) return;

        filterButtons.forEach(btn => btn.classList.remove('active-filter'));
        e.target.classList.add('active-filter');

        const filter = e.target.dataset.filter;
        renderDesigns(filter);
    };

    const addToCart = (designId) => {
        if (!userCarts[currentUserId]) {
            userCarts[currentUserId] = [];
        }
        
        const cart = userCarts[currentUserId];
        if (!cart.find(item => item.id == designId)) {
            const design = designs.find(d => d.id == designId);
            cart.push(design);
            showToast(`${design.name} added to your list!`);
        } else {
            showToast('This design is already in your list.');
        }
        updateCartCount();
    };

    const attachCardEventListeners = () => {
        document.querySelectorAll('.view-details-btn').forEach(button => {
            button.addEventListener('click', (e) => showDetailsModal(e.target.dataset.id));
        });
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent modal from opening if card is clicked
                addToCart(e.target.dataset.id)
            });
        });
    };
    
    // --- MODAL LOGIC ---
    const openModal = (modalId) => document.getElementById(modalId).classList.add('active');
    const closeModal = (modalId) => document.getElementById(modalId).classList.remove('active');

    document.getElementById('login-btn').addEventListener('click', () => openModal('login-modal'));
    document.getElementById('signup-btn').addEventListener('click', () => openModal('signup-modal'));
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal-overlay').classList.remove('active');
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // --- FORM HANDLING ---
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const query = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
            date: new Date().toLocaleString()
        };
        userQueries.push(query);
        showToast('Your query has been sent!');
        e.target.reset();
    });

    // --- ADMIN VIEW LOGIC ---
    const renderAdminView = () => {
        const cartsContainer = document.getElementById('admin-carts-container');
        const queriesContainer = document.getElementById('admin-queries-container');
        cartsContainer.innerHTML = '';
        queriesContainer.innerHTML = '';

        // Render Carts
        if (Object.keys(userCarts).length > 0) {
            for (const userId in userCarts) {
                const userCart = userCarts[userId];
                if(userCart.length > 0) {
                    const userDiv = document.createElement('div');
                    userDiv.className = 'border p-4 rounded-md';
                    let itemsHtml = userCart.map(item => `<li>${item.name} (${item.category}) - ${item.cost}</li>`).join('');
                    userDiv.innerHTML = `<h3 class="font-semibold">User: ${userId}</h3><ul class="list-disc list-inside text-sm text-gray-600 mt-2">${itemsHtml}</ul>`;
                    cartsContainer.appendChild(userDiv);
                }
            }
        } else {
             cartsContainer.innerHTML = '<p class="text-gray-500">No users have added items to their cart yet.</p>';
        }

        // Render Queries
        if (userQueries.length > 0) {
             userQueries.forEach(query => {
                const queryDiv = document.createElement('div');
                queryDiv.className = 'border p-4 rounded-md';
                queryDiv.innerHTML = `
                    <div class="flex justify-between text-sm text-gray-500 mb-2">
                        <span>From: ${query.name} (${query.email})</span>
                        <span>${query.date}</span>
                    </div>
                    <p>${query.message}</p>
                `;
                queriesContainer.appendChild(queryDiv);
             });
        } else {
            queriesContainer.innerHTML = '<p class="text-gray-500">No queries submitted yet.</p>';
        }
    };

    document.getElementById('admin-login-link').addEventListener('click', (e) => {
        e.preventDefault();
        // In a real app, this would be a proper login. Here we just switch views.
        document.getElementById('user-view').classList.add('hidden');
        document.getElementById('admin-view').classList.remove('hidden');
        renderAdminView();
    });

    document.getElementById('back-to-site-btn').addEventListener('click', () => {
        document.getElementById('admin-view').classList.add('hidden');
        document.getElementById('user-view').classList.remove('hidden');
    });


    // --- INITIALIZATION ---
    document.getElementById('filters').addEventListener('click', handleFilterClick);
    renderDesigns(); // Initial render
    updateCartCount();
});
