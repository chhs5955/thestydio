/**
 * THE STUDIO - Main jQuery Script
 * Pure jQuery implementation (no React/Vue)
 */
$(function () {
  var MOBILE_BREAKPOINT = 480;

  /* ========================================================================
     0. Main Visual Swiper Gallery (index.html)
     ======================================================================== */
  if ($('.main-swiper').length && typeof Swiper !== 'undefined') {
    var mainSwiper = new Swiper('.main-swiper', {
      loop: true,
      speed: 650,
      grabCursor: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
      pagination: {
        el: '.main-swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.main-swiper .swiper-button-next',
        prevEl: '.main-swiper .swiper-button-prev'
      }
    });

    $('.main-swiper')
      .on('mouseenter', function () {
        mainSwiper.autoplay.stop();
      })
      .on('mouseleave', function () {
        mainSwiper.autoplay.start();
      });
  }

  /* ========================================================================
     1. Mobile Hamburger Menu Toggle (<= 480px)
     ======================================================================== */
  var $menuToggle = $('.menu-toggle');
  var $mainNav = $('#main-nav');

  $menuToggle.on('click', function (e) {
    e.stopPropagation();
    var isOpen = $mainNav.is(':visible');
    $mainNav.stop(true, true).slideToggle(240);
    $(this).attr('aria-expanded', String(!isOpen));
  });

  // Close mobile menu when clicking outside header
  $(document).on('click', function (e) {
    if ($(window).width() <= MOBILE_BREAKPOINT) {
      if (!$(e.target).closest('.site-header').length && $mainNav.is(':visible')) {
        $mainNav.stop(true, true).slideUp(200);
        $menuToggle.attr('aria-expanded', 'false');
      }
    }
  });

  // Reset inline display style when resizing above mobile breakpoint
  $(window).on('resize', function () {
    if ($(window).width() > MOBILE_BREAKPOINT) {
      $mainNav.removeAttr('style');
      $menuToggle.attr('aria-expanded', 'false');
    }
  });

  /* ========================================================================
     2. Studio & Gallery Lightbox Modal
     ======================================================================== */
  var $lightbox = $('#lightbox-modal');
  var $lightboxImg = $('#lightbox-img');
  var $lightboxTitle = $('#lightbox-title');
  var $lightboxDesc = $('#lightbox-desc');
  var $triggers = $('.js-lightbox-trigger');
  var currentIndex = 0;

  function openLightbox(index) {
    var $visibleTriggers = $('.js-lightbox-trigger:visible');
    if (!$visibleTriggers.length) return;

    if (index < 0) index = $visibleTriggers.length - 1;
    if (index >= $visibleTriggers.length) index = 0;
    currentIndex = index;

    var $item = $visibleTriggers.eq(currentIndex);
    $lightboxImg.attr('src', $item.data('src')).attr('alt', $item.data('title'));
    $lightboxTitle.text($item.data('title') || '촬영 스튜디오');
    $lightboxDesc.text($item.data('desc') || '');

    $lightbox.addClass('is-open').attr('aria-hidden', 'false');
    $('body').css('overflow', 'hidden');
  }

  function closeLightbox() {
    $lightbox.removeClass('is-open').attr('aria-hidden', 'true');
    $('body').css('overflow', '');
  }

  if ($triggers.length && $lightbox.length) {
    $triggers.on('click', function () {
      var idx = $('.js-lightbox-trigger:visible').index(this);
      openLightbox(idx);
    });

    $triggers.on('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var idx = $('.js-lightbox-trigger:visible').index(this);
        openLightbox(idx);
      }
    });

    $('.lightbox-prev').on('click', function (e) {
      e.stopPropagation();
      openLightbox(currentIndex - 1);
    });

    $('.lightbox-next').on('click', function (e) {
      e.stopPropagation();
      openLightbox(currentIndex + 1);
    });

    $('.js-lightbox-close').on('click', closeLightbox);

    $lightbox.on('click', function (e) {
      if ($(e.target).is('#lightbox-modal')) {
        closeLightbox();
      }
    });

    $(document).on('keydown', function (e) {
      if (!$lightbox.hasClass('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
  }

  /* ========================================================================
     3. Footer Policy Modal (개인정보처리방침 / 이용약관)
     ======================================================================== */
  var policyContents = {
    privacy: {
      title: '개인정보처리방침',
      html:
        '<p><strong>1. 수집하는 개인정보 항목</strong><br>' +
        'THE STUDIO는 스튜디오 예약 상담 및 대여 서비스 제공을 위해 이름, 연락처, 이메일, 희망 예약일시 정보를 수집합니다.</p><br>' +
        '<p><strong>2. 개인정보의 이용 목적</strong><br>' +
        '예약 확인, 일정 안내, 고객 문의 응대 및 대여 서비스 제공을 위해서만 사용됩니다.</p><br>' +
        '<p><strong>3. 보유 및 이용 기간</strong><br>' +
        '예약 완료 및 서비스 종료 후 관계 법령에 따른 보관 기간 경과 시 지체 없이 파기합니다.</p>'
    },
    terms: {
      title: '이용약관',
      html:
        '<p><strong>제1조 (예약 및 취소)</strong><br>' +
        '스튜디오 대여는 사전에 인터넷 예약을 하셔야 하며, 예약은 이용일 1일 이전까지 가능합니다.</p><br>' +
        '<p><strong>제2조 (시설 및 장비 이용)</strong><br>' +
        '기본 조명 및 촬영 소품은 무료로 이용 가능하며, 고의 또는 과실로 인한 장비 파손 시 실비가 청구될 수 있습니다.</p><br>' +
        '<p><strong>제3조 (퇴실 안내)</strong><br>' +
        '다음 예약 고객을 위해 이용 종료 시간 10분 전까지 촬영 장비 및 소품을 원위치해 주시기 바랍니다.</p>'
    }
  };

  var $policyModal = $('#policy-modal');

  $('.js-policy-trigger').on('click', function (e) {
    e.preventDefault();
    var type = $(this).data('policy');
    var data = policyContents[type];
    if (!data || !$policyModal.length) return;

    $('#policy-title').text(data.title);
    $('#policy-body').html(data.html);
    $policyModal.addClass('is-open').attr('aria-hidden', 'false');
    $('body').css('overflow', 'hidden');
  });

  $('.js-policy-close').on('click', function () {
    $policyModal.removeClass('is-open').attr('aria-hidden', 'true');
    $('body').css('overflow', '');
  });

  $policyModal.on('click', function (e) {
    if ($(e.target).is('#policy-modal')) {
      $policyModal.removeClass('is-open').attr('aria-hidden', 'true');
      $('body').css('overflow', '');
    }
  });

  /* ========================================================================
     4. Gallery Page: Hero Slider & Category Filter Tabs
     ======================================================================== */
  var $slides = $('.gallery-slider .slide-item');
  if ($slides.length) {
    var slideIndex = 0;
    var slideTimer = null;

    function showSlide(nextIdx) {
      if (nextIdx < 0) nextIdx = $slides.length - 1;
      if (nextIdx >= $slides.length) nextIdx = 0;
      $slides.eq(slideIndex).stop(true, true).fadeOut(350).removeClass('is-active');
      slideIndex = nextIdx;
      $slides.eq(slideIndex).stop(true, true).fadeIn(350).addClass('is-active');
    }

    function startAutoSlide() {
      stopAutoSlide();
      slideTimer = setInterval(function () {
        showSlide(slideIndex + 1);
      }, 4500);
    }

    function stopAutoSlide() {
      if (slideTimer) clearInterval(slideTimer);
    }

    $('.slider-prev').on('click', function () {
      showSlide(slideIndex - 1);
      startAutoSlide();
    });

    $('.slider-next').on('click', function () {
      showSlide(slideIndex + 1);
      startAutoSlide();
    });

    $('.gallery-slider').on('mouseenter', stopAutoSlide).on('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  $('.gallery-tab').on('click', function () {
    var category = $(this).data('category');
    $('.gallery-tab').removeClass('is-active');
    $(this).addClass('is-active');

    if (category === 'all') {
      $('.photo-grid .studio-card').stop(true, true).fadeIn(220);
    } else {
      $('.photo-grid .studio-card').each(function () {
        if ($(this).data('category') === category) {
          $(this).stop(true, true).fadeIn(220);
        } else {
          $(this).stop(true, true).hide();
        }
      });
    }
  });

  /* ========================================================================
     5. Reservation Page: Interactive Calendar & Form Validation
     ======================================================================== */
  var $calendarBody = $('#calendar-body');
  if ($calendarBody.length) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var viewYear = today.getFullYear();
    var viewMonth = today.getMonth();
    var selectedDateStr = '';

    function padZero(num) {
      return num < 10 ? '0' + num : String(num);
    }

    function renderCalendar(year, month) {
      $('#calendar-title').text(year + '년 ' + (month + 1) + '월');
      var firstDay = new Date(year, month, 1).getDay();
      var lastDate = new Date(year, month + 1, 0).getDate();

      var html = '<tr>';
      for (var i = 0; i < firstDay; i++) {
        html += '<td></td>';
      }

      for (var day = 1; day <= lastDate; day++) {
        var cellDate = new Date(year, month, day);
        cellDate.setHours(0, 0, 0, 0);
        var dow = cellDate.getDay();
        var dateStr = year + '-' + padZero(month + 1) + '-' + padZero(day);

        var tdClass = '';
        if (dow === 0) tdClass = 'sun';
        if (dow === 6) tdClass = 'sat';

        var isPastOrToday = cellDate.getTime() <= today.getTime();
        var btnClasses = 'cal-day-btn';
        if (cellDate.getTime() === today.getTime()) btnClasses += ' is-today';
        if (dateStr === selectedDateStr) btnClasses += ' is-selected';

        html +=
          '<td class="' + tdClass + '">' +
          '<button type="button" class="' + btnClasses + '" data-date="' + dateStr + '"' +
          (isPastOrToday ? ' disabled title="예약은 1일 이전까지 가능합니다."' : '') +
          '>' + day + '</button>' +
          '</td>';

        if ((firstDay + day) % 7 === 0 && day !== lastDate) {
          html += '</tr><tr>';
        }
      }

      var remain = (firstDay + lastDate) % 7;
      if (remain !== 0) {
        for (var r = remain; r < 7; r++) {
          html += '<td></td>';
        }
      }
      html += '</tr>';
      $calendarBody.html(html);
    }

    $('#cal-prev').on('click', function () {
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      renderCalendar(viewYear, viewMonth);
    });

    $('#cal-next').on('click', function () {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      renderCalendar(viewYear, viewMonth);
    });

    $calendarBody.on('click', '.cal-day-btn:not(:disabled)', function () {
      selectedDateStr = $(this).data('date');
      $('.cal-day-btn').removeClass('is-selected');
      $(this).addClass('is-selected');
      $('#res-date').val(selectedDateStr);
      $('#res-date-error').hide();
    });

    renderCalendar(viewYear, viewMonth);

    $('#reservation-form').on('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var date = $.trim($('#res-date').val());
      var room = $('#res-room').val();
      var time = $('#res-time').val();
      var name = $.trim($('#res-name').val());
      var phone = $.trim($('#res-phone').val());

      $('.form-error').hide();

      if (!date) {
        $('#res-date-error').show();
        valid = false;
      }
      if (!name) {
        $('#res-name-error').show();
        valid = false;
      }
      if (!phone || phone.length < 9) {
        $('#res-phone-error').show();
        valid = false;
      }

      if (!valid) return;

      $('#policy-title').text('예약 신청 완료');
      $('#policy-body').html(
        '<p><strong>' + $('<div>').text(name).html() + '</strong>님의 스튜디오 예약 신청이 정상적으로 접수되었습니다.</p><br>' +
        '<p>· 예약 스튜디오 : ' + $('<div>').text(room).html() + '<br>' +
        '· 예약 날짜 : ' + $('<div>').text(date).html() + '<br>' +
        '· 이용 시간 : ' + $('<div>').text(time).html() + '<br>' +
        '· 연락처 : ' + $('<div>').text(phone).html() + '</p><br>' +
        '<p style="color:#777;">담당자 확인 후 안내 문자를 발송해 드립니다. (고객센터 1588-1588)</p>'
      );
      $policyModal.addClass('is-open').attr('aria-hidden', 'false');
      $('body').css('overflow', 'hidden');
      this.reset();
      selectedDateStr = '';
      $('.cal-day-btn').removeClass('is-selected');
    });
  }
});
