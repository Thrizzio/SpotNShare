// Main homepage initial JS 
        const stickySection = document.getElementById('sticky-section');
        const header = document.querySelector('header');
        const navBarHeight = document.querySelector('nav').offsetHeight;
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const headerHeight = header.offsetHeight;
            
            if (scrollY > headerHeight) {
                stickySection.classList.add('fixed', 'w-full', 'top-0');
                header.classList.add('hidden');
                document.body.style.paddingTop = stickySection.offsetHeight + 'px';
            } else {
                stickySection.classList.remove('fixed', 'w-full', 'top-0');
                header.classList.remove('hidden');
                document.body.style.paddingTop = '0';
            }
        });