<template>
  <div class="about-page">
    <h1>О проекте</h1>
    <p>
      Веб-приложение для поиска рецептов на Vue.js.
      Содержит 25 рецептов в 6 категориях с возможностью поиска по названию или ингредиенту.
    </p>

    <section>
      <h2>Возможности</h2>
      <ul>
        <li>Поиск по названию блюда или ингредиенту</li>
        <li>25 рецептов в 6 категориях: супы, вторые блюда, завтраки, салаты, десерты, напитки</li>
        <li>Добавление рецептов в избранное с сохранением в LocalStorage</li>
        <li>Асинхронный поиск с имитацией задержки и обработкой ошибок</li>
        <li>Адаптивная сетка карточек</li>
        <li>Восстановление последнего поискового запроса при перезагрузке</li>
      </ul>
    </section>

    <section>
      <h2>Технологии</h2>
      <ul>
        <li>Vue 3 — Composition API, <code>&lt;script setup&gt;</code></li>
        <li>Vue Router — маршрутизация между страницами</li>
        <li>Pinia — управление состоянием приложения</li>
        <li>Vite — сборщик проекта</li>
        <li>LocalStorage — сохранение избранного и поискового запроса</li>
      </ul>
    </section>

    <section>
      <h2>Структура проекта</h2>
      <ul>
        <li><strong>src/components/</strong> — переиспользуемые компоненты (RecipeCard)</li>
        <li><strong>src/views/</strong> — страницы приложения (Home, Recipe, Favorites, Category, About)</li>
        <li><strong>src/stores/</strong> — Pinia store для управления состоянием</li>
        <li><strong>src/composables/</strong> — переиспользуемая логика (useLocalStorage)</li>
        <li><strong>src/data/</strong> — база данных рецептов</li>
      </ul>
    </section>

    <p class="footer-note">Учебный проект, 2026</p>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 800px;
}

.about-page h1 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #212529;
}

.about-page > p {
  font-size: 18px;
  color: #495057;
  margin-bottom: 30px;
  line-height: 1.6;
}

.about-page section {
  margin-bottom: 35px;
}

.about-page h2 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #212529;
}

.about-page ul {
  padding-left: 25px;
}

.about-page li {
  padding: 8px 0;
  font-size: 16px;
  color: #495057;
  line-height: 1.6;
}

.about-page li code {
  background: #f8f9fa;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  color: #e83e8c;
}

.about-page li strong {
  color: #212529;
  font-weight: 600;
}

.footer-note {
  margin-top: 40px;
  color: #adb5bd;
  font-size: 14px;
  font-style: italic;
}
</style>