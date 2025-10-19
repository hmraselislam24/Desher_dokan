
        // AOS Initialize
        AOS.init({
            duration: 1000,  // animation সময় (milliseconds)
            once: true,      // একবারই অ্যানিমেশন চলবে
        });

        function openMenu() {
            document.getElementById('offcanvasMenu').style.right = '0';
        }
        function closeMenu() {
            document.getElementById('offcanvasMenu').style.right = '-250px';
        }

        // Loader hide logic
        window.addEventListener('DOMContentLoaded', function () {
            setTimeout(function () {
                document.getElementById('loader-bg').style.opacity = '0';
                setTimeout(function () {
                    document.getElementById('loader-bg').style.display = 'none';
                }, 500);
            }, 1500); // 1.5 seconds
        });
        
        // search bar
        document.querySelector('.search-btn').addEventListener("click", () => {
            document.querySelector('.responsive-search').classList.toggle('active')
        })
        // memnu btn
        document.querySelector('.menu-btn').addEventListener("click", () => {
            document.querySelector(".offcanvas-menu").classList.add('active')
        })


    //  isotop 

        // Initialize isotope
        var iso = new Isotope('.product-container', {
            itemSelector: '.item',
            layoutMode: 'fitRows'
        });

        // Select all filter buttons
        var filterButtons = document.querySelectorAll('.isotope-filters li');

        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                // active class change
                filterButtons.forEach(b => b.classList.remove('filter-active'));
                this.classList.add('filter-active');

                // Get filter value
                var filterValue = this.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });
            });
        });
    
    
  
    // Example starter JavaScript for disabling form submissions if there are invalid fields
    (() => {
      'use strict'

      // Fetch all the forms we want to apply custom Bootstrap validation styles to
      const forms = document.querySelectorAll('.needs-validation')

      // Loop over them and prevent submission
      Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
          if (!form.checkValidity()) {
            event.preventDefault()
            event.stopPropagation()
          }

          form.classList.add('was-validated')
        }, false)
      })
    })()
  