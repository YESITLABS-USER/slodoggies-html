// DATE-&-TIME-PICKER

$(function () {
    $('input[name="datetimes"]').daterangepicker({
        parentEl: "#create-post-event-popup .modal-body",
        autoUpdateInput: false,
        timePicker: true,
        singleDatePicker: true,
        drops: "auto",
        startDate: moment().startOf('hour'),
        locale: {
            cancelLabel: 'Clear',
            format: 'MM/DD/YYYY hh:mm A'
        }
    });

    // WHEN USER APPLIES DATE
    $('input[name="datetimes"]').on('apply.daterangepicker', function (ev, picker) {
        $(this).val(picker.startDate.format('MM/DD/YYYY hh:mm A'));
    });

    // WHEN USER CLEARS SELECTION
    $('input[name="datetimes"]').on('cancel.daterangepicker', function (ev, picker) {
        $(this).val('');
    });
});

// DATE-&-TIME-PICKER

// WELCOME-POPUP

document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
        var myModal = new bootstrap.Modal(document.getElementById('welcome-slodoggies-popup'));
        myModal.show();
    }, 1000);
});

// WELCOME-POPUP


// VERIFICATION-CODE

$(".inputs").on('keyup.verify', function () {
    if (this.value.length === this.maxLength) {
        $(this).next('.inputs').focus();
    } else if (this.value.length === 0) {
        $(this).prev('.inputs').focus();
    }
});

// VERIFICATION-CODE

// PASSWORD-TOGGLE

$(function () {

    $('.eye').click(function () {
        if ($(this).hasClass('eye-close')) {
            $(this).removeClass('eye-close');
            $(this).addClass('eye-open');
            $(this).parent().parent().find('.password').attr('type', 'text');
        } else {
            $(this).removeClass('eye-open');
            $(this).addClass('eye-close');
            $(this).parent().parent().find('.password').attr('type', 'password');
        }
    });
});

// PASSWORD-TOGGLE


// REDIRECT-DELAY

const delay = 2000; // SECONDS

document.querySelectorAll(".delayed-form").forEach(form => {
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // STOP IMMEDIATE SUBMIT
        setTimeout(() => {
            this.submit(); // SUBMIT AFTER DELAY
        }, delay);
    });
});

// REDIRECT-DELAY

// READ-MORE-LESS

$(document).ready(function () {
    $(".read-more-less").click(function () {
        let parent = $(this).closest(".post-desp");
        parent.toggleClass("expanded");

        if (parent.hasClass("expanded")) {
            $(this).text("Read Less");
        } else {
            $(this).text("Read More");
        }
    });
});

// READ-MORE-LESS


// VIDEO-PLAYER

const containers = document.querySelectorAll('.video-container');

containers.forEach(container => {
    const video = container.querySelector('video');
    const playBtn = container.querySelector('.custom-play-button');

    function togglePlay() {
        if (video.paused || video.ended) {
            video.play();
        } else {
            video.pause();
        }
    }

    video.addEventListener('click', togglePlay);
    playBtn.addEventListener('click', togglePlay);

    video.addEventListener('play', () => {
        container.classList.remove('paused');
    });

    video.addEventListener('pause', () => {
        container.classList.add('paused');
    });

    // SET INITIAL STATE
    container.classList.add('paused');
});

// VIDEO-PLAYER

// EVENT-CHAT

$(document).ready(function () {
    // When clicking the "View Profile" button inside .event-pro-btn,
    // find the nearest .messages-inbox-in ancestor, then the preceding .event-pro-wrp
    $(".event-pro-btn button").on("click", function (e) {
        e.preventDefault();

        // find the wrapper that is before this .messages-inbox-in
        const $wrapper = $(this)
            .closest(".messages-inbox-in")
            .prevAll(".event-pro-wrp")
            .first();

        // Toggle only that wrapper
        if ($wrapper.length) {
            $wrapper.slideToggle("fast");
        }
    });

    // Back button closes only its own .event-pro-wrp
    $(document).on("click", ".event-pro-wrp .back", function (e) {
        e.preventDefault();
        $(this).closest(".event-pro-wrp").slideUp("fast");
    });
});

// EVENT-CHAT

// DISCOVER-PAGE-SEARCH

$('.discover-page input.search-field').on('keyup', function () {
    var value = $(this).val().toLowerCase();

    if (value.length > 0) {
        $('.only-own').slideDown('fast');
    } else {
        $('.only-own').slideUp('fast');
    }

    $('.ser').each(function () {
        var lcval = $(this).text().toLowerCase();
        if (lcval.indexOf(value) > -1) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
});

// DISCOVER-PAGE-SEARCH

// POST-DETAIL-POPUP-SLIDER

$(document).ready(function () {
    $('.post-detail-popup-slider').slick({
        centerMode: true,
        infinite: true,
        centerPadding: '0',
        slidesToShow: 1,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 2000,
        speed: 1000,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '0',
                    slidesToShow: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    arrows: false,
                    dots: true,
                    centerMode: true,
                    centerPadding: '0px',
                    slidesToShow: 1
                }
            }
        ]
    });
});



$(document).on('click', '.saved-post-in', function () {
    $('.post-detail-popup-slider').slick('setPosition');
    $('.post-detail-popup-slider').slick('refresh');
});

$(document).ready(function () {
    $('#post-detail-popup').on('shown.bs.modal', function () {
        setTimeout(function () {
            $('.spinner-wrp').fadeOut();
        }, 500);
    });

    $('#post-detail-popup').on('hidden.bs.modal', function () {
        $('.spinner-wrp').show();
    });
});

// POST-DETAIL-POPUP-SLIDER

// PET-PROFILE-SECTION

$(document).ready(function () {
    $('.pet-pro').on('click', function () {
        $('.pet-pro').removeClass('active');
        $(this).addClass('active');
    });
});

// PET-PROFILE-SECTION


document.addEventListener("DOMContentLoaded", function () {

    // SS250925 Begin

    function initTabs() {
        $(".tab-wrapper").each(function () {
            const $wrapper = $(this);
            const $tabs = $wrapper.find(".cmn-tab-head ul li").not(".tab-bg");
            const $bg = $wrapper.find(".tab-bg");
            const $contents = $wrapper.find(".cmn-tab-content");
            $tabs.each(function (i) {
                const slug = $(this)
                    .text().trim().replace(/[\\/]/g, "")
                    .replace(/\s+/g, "-")
                    .replace(/[^\w-]/g, "")
                    .replace(/-+/g, "-")
                    .toLowerCase();
                $(this).attr("data-filter", "." + slug);
                $contents.eq(i).addClass(slug);
            });
            function updateTabBg() {
                const $active = $tabs.filter(".active");
                $bg.css({
                    left: $active.position().left,
                    top: $active.position().top,
                    width: $active.outerWidth(),
                    height: $active.outerHeight(),
                });
            }
            $tabs.removeClass("active").first().addClass("active");
            $contents.hide().removeClass("active").first().show().addClass("active");
            updateTabBg();

            $tabs.on("click", function () {
                const $t = $(this);
                const filter = $t.attr("data-filter");
                $tabs.removeClass("active");
                $t.addClass("active");
                updateTabBg();
                $contents.filter(".active").removeClass("active").fadeOut(300);
                $contents.filter(filter).addClass("active").fadeIn(300);
            });
        });
    }
    initTabs();
    $('a[data-bs-toggle="tab"]').on("shown.bs.tab");

    // End Of SS250925

    // SS091025 Begin

    if ($(".cmn-accr").length) {
        $(".cmn-accr-toggler").click(function () {
            $(this).next().stop(true, true).slideToggle();
            $(this).toggleClass("active");
            $(this).parent().toggleClass("active");
            $(this).parents(".cmn-accr-item").siblings().find('.cmn-accr-toggler').removeClass("active");
            $(this).parents(".cmn-accr-item").siblings().removeClass("active");
            $(this).parent(".cmn-accr-item").siblings().find(".cmn-accr-content").slideUp();
            $(this).parents(".cmn-accr-item").siblings().find(".cmn-accr-content").slideUp();
        });

        $(".cmn-accr-item").find(".cmn-accr-content").slideUp();
        $(".cmn-accr-item").eq(0).find(".cmn-accr-toggler").addClass('active');
        $(".cmn-accr-item").eq(0).find(".cmn-accr-content").slideDown();
        $(".cmn-accr-item").eq(0).toggleClass("active");
    };
    if (document.querySelector("[data-fancybox]")) {
        Fancybox.bind("[data-fancybox]", {});
    }

    // End Of SS091025
})
// p aad badge csategory 13-09-25

$(document).ready(function () {
$(function () {
  function addBadge() {
    var val = $.trim($("#categoryInput").val());
    if (val !== "") {
      var $badge = $('<span>' + val + ' <i class="fa-solid fa-xmark"></i></span>');
      $("#badgeContainer").append($badge);
      $("#categoryInput").val("");
    }
  }

  // Enter key
  $("#categoryInput").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addBadge();
    }
  });

  // Check icon click
  $("#addBtn").on("click", function (e) {
    e.preventDefault();
    addBadge();
  });

  // Remove badge on X click (delegation)
  $("#badgeContainer").on("click", "i.fa-xmark", function () {
    $(this).parent("span").remove();
  });
});

});

//p drop down toggle

$(document).ready(function(){
   
    $('.avilable-days input, .avilable-days a').on('click', function(e){
        e.preventDefault(); 
        $('#AvailableDays').slideToggle(); 
    });
});