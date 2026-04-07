import './style.css'
import heroImg from './assets/hero.png'
import sakuraImg from './assets/pillows/sakura.png'
import frierenImg from './assets/pillows/frieren.jpeg'
import askaImg from './assets/pillows/aska.jpeg'
import miabiImg from './assets/pillows/miabi.png'
import fernImg from './assets/pillows/fern.png'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <!-- Header -->
  <header class="header">
    <div class="header-container">
      <a href="#hero" class="logo">
        <span class="logo-text">КавайДа</span>
      </a>

      <nav class="nav" id="nav-menu">
        <a href="#hero" class="nav-link">Главная</a>
        <a href="#about" class="nav-link">О нас</a>
        <a href="#gallery" class="nav-link">Галерея работ</a>
        <a href="#order" class="nav-link">Заказать</a>
      </nav>

      <button class="theme-toggle" id="theme-toggle" aria-label="Переключить тему">
        <span class="theme-icon sun"></span>
        <span class="theme-icon moon"></span>
      </button>

      <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Меню">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <main>
    <!-- Hero Section -->
    <section id="hero" class="hero">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="title-main">КавайДа</span>
            <span class="title-sub">Кастомная дакимакура за 5 минут</span>
          </h1>
          <p class="hero-slogan">В обнимку приятнее.</p>
          <p class="hero-description">
            Мы производим дакимакуры по вашим собственным идеям.
            Гарантируем удовлетворительное качество печати и долговечные материалы —
            чтобы каждый момент объятий был как в первый раз.
          </p>
          <div class="hero-buttons">
            <a href="#order" class="btn btn-primary">Заказать сейчас</a>
            <a href="#gallery" class="btn btn-secondary">Смотреть работы</a>
          </div>
        </div>
        <div class="hero-image">
          <img src="${heroImg}" alt="Да, это дакимакура с Фаритом" class="hero-img">
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
      <div class="container">
        <h2 class="section-title">О нас</h2>
        <div class="about-content">
          <div class="about-card">
            <div class="about-icon icon-design"></div>
            <h3>Индивидуальный дизайн</h3>
            <p>Нанесём любое изображение на дакимакуру по вашему выбору</p>
          </div>
          <div class="about-card">
            <div class="about-icon icon-materials"></div>
            <h3>Качественные материалы</h3>
            <p>Используем только гипоаллергенные ткани и безопасные чернила</p>
          </div>
          <div class="about-card">
            <div class="about-icon icon-delivery"></div>
            <h3>Быстрая доставка</h3>
            <p>Отправляем заказы по всей России в течение 3-5 дней</p>
          </div>
          <div class="about-card">
            <div class="about-icon icon-love"></div>
            <h3>Сделано с любовью</h3>
            <p>Каждая дакимакура создаётся с заботой о деталях</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section id="gallery" class="gallery">
      <div class="container">
        <h2 class="section-title">Галерея работ</h2>
        <div class="gallery-wrapper">
          <button class="gallery-nav prev" id="gallery-prev" aria-label="Предыдущее">
            <span></span>
          </button>
          <div class="gallery-carousel" id="gallery-carousel">
            <div class="gallery-track" id="gallery-track">
              <div class="gallery-item">
                <div class="gallery-image">
                  <img src="${sakuraImg}" alt="Дакимакура Сакура">
                </div>
                <p class="gallery-caption">Дакимакура «Сакура»</p>
              </div>
              <div class="gallery-item">
                <div class="gallery-image">
                  <img src="${frierenImg}" alt="Дакимакура Фрирен">
                </div>
                <p class="gallery-caption">Дакимакура «Фрирен»</p>
              </div>
              <div class="gallery-item">
                <div class="gallery-image">
                  <img src="${askaImg}" alt="Дакимакура Аска">
                </div>
                <p class="gallery-caption">Дакимакура «Аска»</p>
              </div>
              <div class="gallery-item">
                <div class="gallery-image">
                  <img src="${miabiImg}" alt="Дакимакура Мияби">
                </div>
                <p class="gallery-caption">Дакимакура «Мияби»</p>
              </div>
              <div class="gallery-item">
                <div class="gallery-image">
                  <img src="${fernImg}" alt="Дакимакура Ферн">
                </div>
                <p class="gallery-caption">Дакимакура «Ферн»</p>
              </div>
            </div>
          </div>
          <button class="gallery-nav next" id="gallery-next" aria-label="Следующее">
            <span></span>
          </button>
        </div>
        <div class="gallery-dots" id="gallery-dots"></div>
      </div>
    </section>

    <!-- Order Section -->
    <section id="order" class="order">
      <div class="container">
        <h2 class="section-title">Заказать дакимакуру</h2>
        <form class="order-form" id="order-form">
          <div class="order-images">
            <div class="image-upload" id="upload-front">
              <input type="file" id="front-image" accept="image/*" hidden>
              <div class="upload-area">
                <span class="upload-icon"></span>
                <span class="upload-text">Передняя сторона</span>
                <span class="upload-hint">Нажмите или перетащите изображение</span>
              </div>
              <img class="preview" id="preview-front" alt="Предпросмотр передней стороны">
            </div>
            <div class="image-upload" id="upload-back">
              <input type="file" id="back-image" accept="image/*" hidden>
              <div class="upload-area">
                <span class="upload-icon"></span>
                <span class="upload-text">Задняя сторона</span>
                <span class="upload-hint">Нажмите или перетащите изображение</span>
              </div>
              <img class="preview" id="preview-back" alt="Предпросмотр задней стороны">
            </div>
          </div>

          <div class="order-details">
            <div class="form-group">
              <label for="size-select">Размер дакимакуры</label>
              <select id="size-select" name="size" required>
                <option value="" disabled selected>Выберите размер</option>
                <option value="50x20">50×20 см — 1 699 ₽</option>
                <option value="150x50">150×50 см — 4 999 ₽</option>
                <option value="180x60">180×60 см — 6 199 ₽</option>
              </select>
            </div>

            <div class="form-group">
              <label for="contact-input">Контакт для связи</label>
              <input
                type="text"
                id="contact-input"
                name="contact"
                placeholder="Телефон, email или @username ВКонтакте"
                required
              >
            </div>

            <div class="form-group">
              <label for="comments">Комментарий к заказу (необязательно)</label>
              <textarea id="comments" name="comments" rows="3" placeholder="Пожелания к заказу..."></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-full">Оформить заказ</button>

            <div class="price-display" id="price-display">
              <span class="price-label">Итого:</span>
              <span class="price-value">0 ₽</span>
            </div>
          </div>
        </form>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="footer" id="contacts">
    <div class="container">
      <div class="footer-content">
        <div class="footer-main">
          <h3 class="footer-title">Контакты</h3>
          <div class="footer-contacts">
            <p class="contact-item">
              <span class="contact-icon icon-phone"></span>
              <a href="tel:+79991234567">+7 (999) 123-45-67</a>
            </p>
            <p class="contact-item">
              <span class="contact-icon icon-email"></span>
              <a href="mailto:hello@kawaida.ru">hello@kawaida.ru</a>
            </p>
            <p class="contact-item">
              <span class="contact-icon icon-location"></span>
              <span>Россия, Екатеринбург</span>
            </p>
          </div>
          <a href="https://vk.com/" target="_blank" rel="noopener noreferrer" class="btn btn-vk">
            Группа ВКонтакте
          </a>
        </div>
        <div class="footer-legal">
          <p>Магазин имеет право отказать в оформлении услуги при использовании изображений, нарушающих законодательство Российской Федерации.</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 КавайДа. Все права защищены.</p>
      </div>
    </div>
  </footer>
`

// цветовые темы
const themeToggle = document.getElementById('theme-toggle') as HTMLButtonElement
const html = document.documentElement

const savedTheme = localStorage.getItem('theme') || 'light'
html.setAttribute('data-theme', savedTheme)

themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme')
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  html.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
})

const mobileMenuToggle = document.getElementById('mobile-menu-toggle') as HTMLButtonElement
const navMenu = document.getElementById('nav-menu') as HTMLElement

mobileMenuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active')
  mobileMenuToggle.classList.toggle('active')
})

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active')
    mobileMenuToggle.classList.remove('active')
  })
})

// карусель
const galleryTrack = document.getElementById('gallery-track') as HTMLElement
const galleryPrev = document.getElementById('gallery-prev') as HTMLButtonElement
const galleryNext = document.getElementById('gallery-next') as HTMLButtonElement
const galleryDots = document.getElementById('gallery-dots') as HTMLElement

let currentSlide = 0
const items = document.querySelectorAll('.gallery-item')
const totalSlides = items.length

items.forEach((_, index) => {
  const dot = document.createElement('button')
  dot.classList.add('gallery-dot')
  if (index === 0) dot.classList.add('active')
  dot.addEventListener('click', () => goToSlide(index))
  galleryDots.appendChild(dot)
})

const dots = document.querySelectorAll('.gallery-dot')

function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide)
  })
}

function goToSlide(index: number) {
  currentSlide = index
  const offset = -currentSlide * 100
  galleryTrack.style.transform = `translateX(${offset}%)`
  updateDots()
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides
  goToSlide(currentSlide)
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides
  goToSlide(currentSlide)
}

galleryNext.addEventListener('click', nextSlide)
galleryPrev.addEventListener('click', prevSlide)

let autoSlide = setInterval(nextSlide, 5000)

const galleryWrapper = document.querySelector('.gallery-wrapper')
galleryWrapper?.addEventListener('mouseenter', () => clearInterval(autoSlide))
galleryWrapper?.addEventListener('mouseleave', () => {
  autoSlide = setInterval(nextSlide, 5000)
})

const frontUpload = document.getElementById('upload-front') as HTMLElement
const backUpload = document.getElementById('upload-back') as HTMLElement
const frontInput = document.getElementById('front-image') as HTMLInputElement
const backInput = document.getElementById('back-image') as HTMLInputElement
const previewFront = document.getElementById('preview-front') as HTMLImageElement
const previewBack = document.getElementById('preview-back') as HTMLImageElement

function setupUpload(
  uploadArea: HTMLElement,
  input: HTMLInputElement,
  preview: HTMLImageElement
) {
  uploadArea.addEventListener('click', () => input.click())
  
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault()
    uploadArea.classList.add('dragover')
  })
  
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover')
  })
  
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault()
    uploadArea.classList.remove('dragover')
    const files = e.dataTransfer?.files
    if (files && files[0]) {
      handleFile(files[0], preview)
      input.files = files
    }
  })
  
  input.addEventListener('change', () => {
    if (input.files && input.files[0]) {
      handleFile(input.files[0], preview)
    }
  })
}

function handleFile(file: File, preview: HTMLImageElement) {
  if (file.type.startsWith('image/')) {
    const reader = new FileReader()
    reader.onload = (e) => {
      preview.src = e.target?.result as string
      preview.style.display = 'block'
      const uploadArea = preview.previousElementSibling
      if (uploadArea) {
        uploadArea.classList.add('hidden')
      }
    }
    reader.readAsDataURL(file)
  }
}

setupUpload(frontUpload, frontInput, previewFront)
setupUpload(backUpload, backInput, previewBack)

const orderForm = document.getElementById('order-form') as HTMLFormElement
const sizeSelect = document.getElementById('size-select') as HTMLSelectElement
const priceDisplay = document.getElementById('price-display') as HTMLElement

const prices: Record<string, number> = {
  '50x20': 1699,
  '150x50': 4999,
  '180x60': 6199
}

sizeSelect.addEventListener('change', () => {
  const size = sizeSelect.value
  const price = prices[size] || 0
  const priceValue = priceDisplay.querySelector('.price-value')
  if (priceValue) {
    priceValue.textContent = `${price.toLocaleString('ru-RU')} ₽`
  }
  priceDisplay.classList.toggle('visible', price > 0)
})

orderForm.addEventListener('submit', (e) => {
  e.preventDefault()
  
  const size = sizeSelect.value
  const contact = document.getElementById('contact-input') as HTMLInputElement
  const comments = document.getElementById('comments') as HTMLTextAreaElement
  
  if (!size) {
    alert('Пожалуйста, выберите размер дакимакуры')
    return
  }
  
  if (!contact.value.trim()) {
    alert('Пожалуйста, укажите контактные данные')
    return
  }
  
  // todo: отправка данных формы на сервак
  alert(`Спасибо за заказ!\n\nРазмер: ${size}\nКонтакт: ${contact.value}\nКомментарий: ${comments.value || 'Нет'}\n\nМы свяжемся с вами в ближайшее время.`)

  orderForm.reset()
  previewFront.style.display = 'none'
  previewBack.style.display = 'none'
  priceDisplay.classList.remove('visible')
  
  const frontUploadArea = frontUpload.querySelector('.upload-area')
  const backUploadArea = backUpload.querySelector('.upload-area')
  frontUploadArea?.classList.remove('hidden')
  backUploadArea?.classList.remove('hidden')
})
