// ===== 탭 처리 (기존 코드 그대로) =====
const marketTab = document.getElementById('market-tab');
const beautyTab = document.getElementById('beauty-tab');

marketTab.addEventListener('click', () => {
  marketTab.classList.add('active');
  beautyTab.classList.remove('active');
});

beautyTab.addEventListener('click', () => {
  beautyTab.classList.add('active');
  marketTab.classList.remove('active');
});


// ===== 배너(상단 슬라이드) 처리 =====
// HTML 구조 예: <div class="banner"> <button class="prev"> ... <div class="slide"> ... </div> <button class="next"> ...
const bannerSlides = document.querySelectorAll('.banner .slide');
const bannerPrevBtn = document.querySelector('.banner .prev');
const bannerNextBtn = document.querySelector('.banner .next');

let bannerIndex = 0;

function showBanner(index) {
  if (!bannerSlides || bannerSlides.length === 0) return;
  bannerSlides.forEach(s => s.classList.remove('active'));
  bannerSlides[index].classList.add('active');
}

if (bannerPrevBtn) {
  bannerPrevBtn.addEventListener('click', () => {
    bannerIndex = (bannerIndex === 0) ? bannerSlides.length - 1 : bannerIndex - 1;
    showBanner(bannerIndex);
  });
}
if (bannerNextBtn) {
  bannerNextBtn.addEventListener('click', () => {
    bannerIndex = (bannerIndex === bannerSlides.length - 1) ? 0 : bannerIndex + 1;
    showBanner(bannerIndex);
  });
}


// ===== 상품 슬라이더 처리 (6개 → 2줄, 한 번에 3개 보이기 예시) =====
// HTML 구조 예:
// <div class="product-slider">
//   <button class="prev">...</button>
//   <div class="product-wrapper"><div class="product-list">...cards...</div></div>
//   <button class="next">...</button>
// </div>

const productList = document.querySelector('.product-slider .product-list');
const productPrevBtn = document.querySelector('.product-slider .prev');
const productNextBtn = document.querySelector('.product-slider .next');

if (productList) {
  const productCards = productList.querySelectorAll('.product-card');
  const itemsPerSlide = 3; // 한 번에 보이는 카드 수 (PC 기준)
  const totalItems = productCards.length;
  const totalSlides = Math.max(1, Math.ceil(totalItems / itemsPerSlide));

  let productSlideIndex = 0;

  // 페이지 이동 시 실행
  function updateProductSlide() {
    // 한 슬라이드가 차지하는 % = 100 / totalSlides
    const percentPerSlide = 100 / totalSlides;
    const moveX = productSlideIndex * percentPerSlide;
    productList.style.transform = `translateX(-${moveX}%)`;
  }

  if (productNextBtn) {
    productNextBtn.addEventListener('click', () => {
      productSlideIndex = (productSlideIndex + 1) % totalSlides;
      updateProductSlide();
    });
  }

  if (productPrevBtn) {
    productPrevBtn.addEventListener('click', () => {
      productSlideIndex = (productSlideIndex - 1 + totalSlides) % totalSlides;
      updateProductSlide();
    });
  }

  // 초기 렌더링
  updateProductSlide();
}
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const list = document.querySelector('.product-list');

prev.addEventListener('click', () => {
  list.scrollBy({ left: -300, behavior: 'smooth' });
});

next.addEventListener('click', () => {
  list.scrollBy({ left: 300, behavior: 'smooth' });
});
