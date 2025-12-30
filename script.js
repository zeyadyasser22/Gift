const correctDate = "2025-11-14"; // غير التاريخ هنا

let errorStep = 0;
const errors = [
  "خلي بالك بقي يحبيبي هزعل كدا 😠",
  "طب وبعدين بقي ؟",
  "💔 للدرجادي نسياني"
];

function checkDate() {
  const input = document.getElementById("dateInput").value;
  const errorText = document.getElementById("errorText");

  if (input === correctDate) {
    const overlay = document.getElementById("dateOverlay");
    const content = document.getElementById("content");
    
    // Animate modal exit
    overlay.style.animation = "fadeOut 0.5s ease forwards";
    
    setTimeout(() => {
      overlay.style.display = "none";
      content.classList.remove("hidden");
      document.getElementById("loveSong").play();
      
      // Trigger scroll animations
      initScrollAnimations();
    }, 500);
  } else {
    errorText.innerText = errors[errorStep];
    errorText.style.animation = "none";
    setTimeout(() => {
      errorText.style.animation = "shake 0.5s ease";
    }, 10);
    errorStep = (errorStep + 1) % errors.length;
  }
}

// Scroll-triggered animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.8s ease forwards";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections and images
  document.querySelectorAll("section, .gallery img, .video-item").forEach(el => {
    el.style.opacity = "0";
    observer.observe(el);
  });
}

// Toggle more videos
function toggleMoreVideos() {
  const hiddenVideos = document.querySelectorAll('.video-item.hidden-video');
  const allVideos = document.querySelectorAll('.video-item');
  const showMoreBtn = document.getElementById('showMoreVideos');
  const btnText = showMoreBtn.querySelector('.btn-text');
  const btnIcon = showMoreBtn.querySelector('.btn-icon');
  
  const isExpanded = showMoreBtn.classList.contains('expanded');
  
  if (isExpanded) {
    // Hide videos (keep only first 2 visible)
    allVideos.forEach((video, index) => {
      if (index >= 2) {
        video.style.opacity = "0";
        video.style.transform = "scale(0.9)";
        setTimeout(() => {
          video.classList.add('hidden-video');
          video.classList.remove('show-video');
        }, 400);
      }
    });
    
    showMoreBtn.classList.remove('expanded');
    btnText.textContent = 'شوف المزيد من الفيديوهات 💕';
    btnIcon.textContent = '▼';
  } else {
    // Show all videos
    hiddenVideos.forEach((video, index) => {
      video.classList.remove('hidden-video');
      setTimeout(() => {
        video.classList.add('show-video');
      }, 50);
    });
    
    showMoreBtn.classList.add('expanded');
    btnText.textContent = 'أخفِ الفيديوهات 💕';
    btnIcon.textContent = '▲';
  }
}

// Hide show more button if there are no hidden videos
document.addEventListener('DOMContentLoaded', function() {
  const hiddenVideos = document.querySelectorAll('.video-item.hidden-video');
  const showMoreBtn = document.getElementById('showMoreVideos');
  
  if (!showMoreBtn) return;
  
  if (hiddenVideos.length === 0) {
    showMoreBtn.style.display = 'none';
  }
});

