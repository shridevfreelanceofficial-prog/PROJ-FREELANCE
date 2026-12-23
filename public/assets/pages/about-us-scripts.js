try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( function () {
    var link = document.querySelector('.dropdowntitlle a');
    var originalHref = link.getAttribute('href');

    function updateLink() {
        if (window.innerWidth <= 992) {
            link.setAttribute('href', '#');
        } else {
            link.setAttribute('href', originalHref);
        }
    }

    updateLink();
    window.addEventListener('resize', updateLink);
});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

             // Mobile image click → trigger desktop submit
             $(".mobile_btn img").on("click", function(e) {
                 e.preventDefault();

                 $(".explore-lottie-submit").trigger("click");
             });

         });
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( function () {
    const mobileBtn = document.querySelector(".mobile_btn img");
    const form = document.getElementById("footerEnquiryForm");

    if (mobileBtn) {
        mobileBtn?.addEventListener("click", function () {
            form.submit();
        });
    }
});
} catch(e) { console.warn('Page script err:', e); }
try {
$(".knowMore").click(function() {

    $(".knowmoremodal").addClass('showmodal')

    $(".knowmorebg").addClass('showbg')

})

$(".knowmorebg").click(function() {

    $(".knowmoremodal").removeClass('showmodal')

    $(this).removeClass('showbg')

})

$(".noteTitle").click(function() {

    $('.knowmoremodalInner').toggleClass("upwards")

})

$(".knowmoremodalInner .closebtn").click(function() {

    $(".knowmoremodal").removeClass('showmodal')

    $(".knowmorebg").removeClass('showbg')

})
} catch(e) { console.warn('Page script err:', e); }
try {
var thumbSwiper = new Swiper(".videothumb", {

    direction: 'vertical',

    slidesPerView: 2,

    spaceBetween: 10,

    // freeMode: true,

    // watchSlidesProgress: true,

    loop: false, // Enable loop

    grid: {

        // rows: 2,

        fill: 'column',

    },

});



var mainSwiper = new Swiper(".videoslider", {

    direction: 'vertical',

    spaceBetween: 10,

    loop: false,

    navigation: {

        nextEl: ".videoslider-next",

        prevEl: ".videoslider-prev",

    },

    thumbs: {

        swiper: thumbSwiper,

    },

});
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {



    const modal = document.getElementById('customModal');

    if (!modal) return;



    const openBtn = document.getElementById('openModal');

    const closeBtn = document.querySelector('.closeModal');



    const modalContent = document.querySelector('.modal-content-new');

    const modalBody = document.querySelector('.modal-body-new');



    let scrollY = 0;



    /* -------------------------

       FIX: WHEEL HANDLER

    -------------------------- */

    function docWheelHandler(e) {



        // If scrolling outside modal-body → BLOCK GSAP scroll

        if (!modalBody.contains(e.target)) {

            e.preventDefault();

            return;

        }



        const delta = e.deltaY;

        const atTop = modalBody.scrollTop <= 0;

        const atBottom =

            modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight - 1;



        // Prevent modal overscroll → stops page scroll

        if ((atTop && delta < 0) || (atBottom && delta > 0)) {

            e.preventDefault();

        }

    }



    /* -------------------------

       FIX: TOUCH HANDLER

    -------------------------- */

    let touchStartY = 0;



    function modalTouchStart(e) {

        if (e.touches.length === 1) {

            touchStartY = e.touches[0].clientY;

        }

    }



    function modalTouchMove(e) {



        if (!modalBody.contains(e.target)) {

            e.preventDefault(); // BLOCK background scrolling

            return;

        }



        const curY = e.touches[0].clientY;

        const deltaY = curY - touchStartY;

        touchStartY = curY;



        const atTop = modalBody.scrollTop <= 0;

        const atBottom =

            modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight - 1;



        // prevent bounce overscroll

        if ((atTop && deltaY > 0) || (atBottom && deltaY < 0)) {

            e.preventDefault();

        }

    }



    /* -------------------------

       OPEN MODAL

    -------------------------- */

    function openModal(e) {

        if (e) e.preventDefault();



        scrollY = window.scrollY;

        document.body.classList.add('modal-open');

        document.body.style.top = `-${scrollY}px`;



        modal.style.display = 'flex';



        // Block background scroll completely

        document.addEventListener('wheel', docWheelHandler, {

            passive: false

        });

        document.addEventListener('touchmove', docWheelHandler, {

            passive: false

        });



        modalBody?.addEventListener('touchstart', modalTouchStart, {

            passive: false

        });

        modalBody?.addEventListener('touchmove', modalTouchMove, {

            passive: false

        });



        modalContent.setAttribute('tabindex', '-1');

        modalContent.focus();

    }



    /* -------------------------

       CLOSE MODAL

    -------------------------- */

    function closeModal() {



        modal.style.display = 'none';



        // Remove lock

        document.removeEventListener('wheel', docWheelHandler);

        document.removeEventListener('touchmove', docWheelHandler);



        modalBody.removeEventListener('touchstart', modalTouchStart);

        modalBody.removeEventListener('touchmove', modalTouchMove);



        document.body.classList.remove('modal-open');

        document.body.style.top = '';



        window.scrollTo(0, scrollY);



        modalContent.removeAttribute('tabindex');

    }



    /* -------------------------

       EVENTS

    -------------------------- */

    if(openBtn) openBtn?.addEventListener('click', openModal);

    if(closeBtn) closeBtn?.addEventListener('click', closeModal);



    // close on outside click

    modal?.addEventListener('click', (e) => {

        if (e.target === modal) closeModal();

    });



    // ESC key

    document.addEventListener('keydown', (e) => {

        if (e.key === "Escape" && modal.style.display === "flex") {

            closeModal();

        }

    });



});
} catch(e) { console.warn('Page script err:', e); }
try {
// const modal1 = document.querySelector('.modal-content-new');



// modal.addEventListener('wheel', function(e) {

//     e.stopPropagation(); // prevent outer scroll from hijacking

// });
} catch(e) { console.warn('Page script err:', e); }
try {
//onst openBtn = document.getElementById('openModal');



// Add active class on click

// if(openBtn) openBtn?.addEventListener('click', function(e) {

//     e.preventDefault();

//     e.stopPropagation(); // prevent closing when clicking the button

//     openBtn.classList.add('active');

// });



// // Remove active class when clicking anywhere else

// document.addEventListener('click', function() {

//     openBtn.classList.remove('active');

// });
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    // Lottie DIV click → submit form
    $('.explore-lottie-submit').on('click', function(e) {
        e.preventDefault();
        $('#footerEnquiryForm').trigger('submit');
    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    $('#footerEnquiryForm').on('submit', function(e) {
        e.preventDefault();

        let valid = true;
        $('.error-text').text('');

        function showError(id, msg) {
            $('#' + id).siblings('.error-text').text(msg);
            valid = false;
        }

        if (!$('#name').val().trim()) showError('name', 'Name is required');
        if (!$('#phone').val().trim()) showError('phone', 'Phone is required');
        if (!$('#email').val().trim()) showError('email', 'Email is required');
        if (!$('#company').val().trim()) showError('company', 'Company is required');
        if (!$('#city').val().trim()) showError('city', 'City is required');
        if (!$('#country').val()) showError('country', 'Country is required');
        if (!$('#postal').val().trim()) showError('postal', 'Postal Code is required');
        if (!$('#subject').val().trim()) showError('subject', 'Subject is required');
        if (!$('#message').val().trim()) showError('message', 'Message is required');

        if (!valid) return;

        $.ajax({
            url: "https://www.imperialfragrances.com/wp-admin/admin-ajax.php",
            type: "POST",
            data: $('#footerEnquiryForm').serialize() + '&action=save_footer_enquiry',
            beforeSend: function() {
                $('.explore-lottie-submit').addClass('loading');
            },
            success: function(res) {
                $('.explore-lottie-submit').removeClass('loading');

                if (res.success) {
                    alert('Thank you! Your enquiry has been sent.');
                    $('#footerEnquiryForm')[0].reset();
                } else {
                    alert(res.data);
                }
            },
            error: function() {
                $('.explore-lottie-submit').removeClass('loading');
                alert('Something went wrong. Please try again.');
            }
        });

    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
const trigger = document.querySelector(".select-trigger");
const options = document.querySelector(".select-options");
const searchInput = document.querySelector(".search input");
const selectedValue = document.querySelector(".selected-value");
const hiddenSelect = document.getElementById("country");

trigger?.addEventListener("click", () => {
    options.style.display = options.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".select-options li").forEach(item => {
    item?.addEventListener("click", function() {

        const value = this.getAttribute("data-value");
        const text = this.innerText.trim();
        const flag = this.querySelector("img")?.outerHTML || "";

        selectedValue.innerHTML = flag + " " + text;
        hiddenSelect.value = value;

        options.style.display = "none";
    });
});

searchInput?.addEventListener("keyup", function() {
    const filter = this.value.toLowerCase();
    document.querySelectorAll(".select-options li").forEach(li => {
        const text = li.innerText.toLowerCase();
        li.style.display = text.includes(filter) ? "flex" : "none";
    });
});

document.addEventListener("click", function(e) {
    if (!e.target.closest(".custom-select")) {
        options.style.display = "none";
    }
});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    $('#footerEnquiryForm').on('submit', function(e) {
        e.preventDefault();

        let valid = true;
        $('.error-text').text('');

        function error(id, msg) {
            $('#' + id).siblings('.error-text').text(msg);
            valid = false;
        }

        if (!$('#name').val()) error('name', 'Name required');
        if (!$('#phone').val()) error('phone', 'Phone required');
        if (!$('#email').val()) error('email', 'Email required');
        if (!$('#company').val()) error('company', 'Company required');
        if (!$('#city').val()) error('city', 'City required');
        if (!$('#country').val()) error('country', 'Country required');
        if (!$('#postal').val()) error('postal', 'Postal required');
        if (!$('#subject').val()) error('subject', 'Subject required');
        if (!$('#message').val()) error('message', 'Message required');

        if (!valid) return;

        $.ajax({
            url: "https://www.imperialfragrances.com/wp-admin/admin-ajax.php",
            type: "POST",
            data: $('#footerEnquiryForm').serialize() + '&action=save_footer_enquiry',
            success: function(res) {
                if (res.success) {
                    alert('Form submitted successfully');
                    $('#footerEnquiryForm')[0].reset();
                } else {
                    alert(res.data);
                }
            }
        });

    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const container1 = document.getElementById("earthContainer");
if (container1) {
  // Earth handled by custom.js
}
} catch(e) { console.warn('Page script err:', e); }
try {
var right = document.getElementsByClassName("right");
      var si = right.length;
      var z = 1;
      turnRight();
      function turnRight() {
        console.log(si, right.length, "RIGHT CLICK");

        if (si >= 1) {
          si--;
        }
        console.log(si, "SII AFTER RIGHT CLICK");
        // ⛔ STOP when si reaches right.length
        if (si === 0) {
          si++;
          return;
        }
        // var si = right.length;
        right[si].classList.add("flip");
        z++;
        right[si].style.zIndex = z;
      }

      function turnLeft() {
        console.log(si, right.length, "LEFT CLICK");
        // if (si === right.length) return;
        if (si < right.length) {
          si++;
        }

        // ⛔ STOP when si reaches right.length
        if (si === right.length) {
          si--;
          return;
        }
        // var si = right.length;
        right[si - 1].className = "right";
        setTimeout(function () {
          right[si - 1].style.zIndex = "auto";
        }, 350);
      }
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
        const video = document.querySelector(".CommitmentvideoWrapper video");

        const soundIcon = document.querySelector("#abtsoundBtn i");
        const playPauseIcon = document.querySelector("#abtplaypause i");
        const fullscreenIcon = document.querySelector("#abtfullscreen i");

        if (!video) return;

        /* 🔊 SOUND */
        document
          .querySelector("#abtsoundBtn")
          .addEventListener("click", (e) => {
            e.stopPropagation();
            video.muted = !video.muted;

            soundIcon.classList.toggle("bi-volume-mute-fill", video.muted);
            soundIcon.classList.toggle("bi-volume-up-fill", !video.muted);
          });

        /* ▶️ PLAY / PAUSE */
        document
          .querySelector("#abtplaypause")
          .addEventListener("click", (e) => {
            e.stopPropagation();

            if (video.paused) {
              video.play();
              playPauseIcon.classList.replace("bi-play-fill", "bi-pause");
            } else {
              video.pause();
              playPauseIcon.classList.replace("bi-pause", "bi-play-fill");
            }
          });

      
      });
} catch(e) { console.warn('Page script err:', e); }
