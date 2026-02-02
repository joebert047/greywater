// Dark mode toggle
console.log('[DEBUG] Initializing script.js...');
const themeToggle = document.getElementById('themeToggle');
console.log('[DEBUG] themeToggle found:', !!themeToggle);

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
console.log('[DEBUG] Current theme:', currentTheme);
if (currentTheme === 'light') {
    document.documentElement.classList.add('light-mode');
}

// DIAGNOSTIC: Check for nav-btn elements
const navBtns = document.querySelectorAll('.nav-btn');
console.log('[DEBUG] .nav-btn elements found:', navBtns.length);

// DIAGNOSTIC: Check for tab-link elements
const tabLinks = document.querySelectorAll('.tab-link');
console.log('[DEBUG] .tab-link elements found:', tabLinks.length);

// DIAGNOSTIC: Check for modal elements
const modalIds = ['helpModal', 'historyModal', 'exportModal', 'newProjectModal', 'loadProjectModal'];
modalIds.forEach(id => {
    const el = document.getElementById(id);
    console.log(`[DEBUG] Modal '${id}' found:`, !!el);
});



themeToggle.addEventListener('click', function() {
    document.documentElement.classList.toggle('light-mode');
    const isLightMode = document.documentElement.classList.contains('light-mode');
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Remove active class from all sidebar items
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Set sidebar item active
    const sidebarItem = document.querySelector(`.sidebar-item[onclick="switchTab('${tabName}')"]`);
    if (sidebarItem) {
        sidebarItem.classList.add('active');
    }
    
    // Set nav link active (using .tab-link class, not .nav-btn)
    const navLink = document.querySelector(`.tab-link[onclick="switchTab('${tabName}')"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
}

// Modal functions
function showModal(modalName) {
    const modalMap = {
        'help': 'helpModal',
        'history': 'historyModal',
        'export': 'exportModal',
        'newProject': 'newProjectModal',
        'loadProject': 'loadProjectModal'
    };
    
    const modalId = modalMap[modalName];
    if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }
}

function hideModal(modalName) {
    const modalMap = {
        'help': 'helpModal',
        'history': 'historyModal',
        'export': 'exportModal',
        'newProject': 'newProjectModal',
        'loadProject': 'loadProjectModal'
    };
    
    const modalId = modalMap[modalName];
    if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }
}
