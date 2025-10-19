        // Loader hide logic
        window.addEventListener('DOMContentLoaded', function () {
            setTimeout(function () {
                document.getElementById('loader-bg').style.opacity = '0';
                setTimeout(function () {
                    document.getElementById('loader-bg').style.display = 'none';
                }, 500);
            }, 1500); // 1.5 seconds
        });