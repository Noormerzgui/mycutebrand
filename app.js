document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const navList = document.querySelector('.nav ul');

    document.querySelectorAll('[data-page]').forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');

            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.toggle('active', navLink.getAttribute('data-page') === targetPage);
            });

            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active');
                if (page.id === targetPage) {
                    page.classList.add('active');
                }
            });

            navList.classList.remove('show');
            window.scrollTo(0, 0);
        });
    });

    menuBtn.addEventListener('click', function() {
        navList.classList.toggle('show');
    });

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert("Added to cart ♡");
        });
    });

    document.querySelectorAll('.form form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Form submitted successfully ♡ (demo only)");
        });
    });

    function addFloatingElements() {
        const floatingContainer = document.querySelector('.floating');
        if (!floatingContainer) return;
        
        const symbols = ['♥', '♡', '✦', '♡', '♥', '✦'];
        for (let i = 0; i < 12; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            spark.textContent = symbols[i % symbols.length];
            spark.style.left = `${Math.random() * 100}%`;
            spark.style.animationDelay = `${Math.random() * 5}s`;
            floatingContainer.appendChild(spark);
        }
    }
    
    addFloatingElements();
});