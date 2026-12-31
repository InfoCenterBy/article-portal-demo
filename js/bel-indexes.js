(() => {
  const page = document.querySelector('.bel-indexes')
  if (!page) return

  // Тестовые срезы. Региональные цены идут в порядке областей на карте, затем Минск.
  const periods = {
    week: {
      date: '1–7 мая 2026 года',
      up: 25,
      down: 10,
      regions: [77.25, 78.26, 76.34, 75.21, 74.26, 78.15, 78.40],
      changes: ['+1,4% (+1,07 ƃ)', '-0,4% (-0,31 ƃ)', '+1,2% (+0,91 ƃ)', '-0,9% (-0,68 ƃ)', '+0,5% (+0,37 ƃ)', '+0,7% (+0,54 ƃ)', '+0,97% (+0,75 ƃ)'],
      products: [
        ['apple', 'Яблоки импортные, кг', 1.71, '-6,56% (-0,12 ƃ)'],
        ['egg', 'Яйца куриные, 10 шт.', 3.02, '-10,31% (-2,8 ƃ)'],
        ['coffee', 'Кофе натуральный, кг', 60.64, '+3,94% (+2,30 ƃ)'],
        ['ice-cream-cone', 'Мороженое молочное, сливочное, пломбир, с заменителем молочного жира производства Республики Беларусь, кг', 21.61, '+3,84% (+0,80 ƃ)'],
        ['droplet', 'Масло подсолнечное, л', 6.33, '+3,26% (+0,20 ƃ)'],
        ['bean', 'Картофель, кг', 0.99, '-2,88% (-0,03 ƃ)'],
        ['wheat', 'Мука пшеничная, кг', 1.79, '+1,70% (+0,03 ƃ)'],
        ['milk', 'Молоко, л', 2.67, '-1,48% (-0,04 ƃ)']
      ]
    },
    month: {
      date: '1–31 мая 2026 года',
      up: 19,
      down: 16,
      regions: [74.18, 75.34, 76.05, 74.32, 75.12, 73.06, 77.14],
      changes: ['-1,2% (-0,90 ƃ)', '+2,3% (+1,69 ƃ)', '+1,6% (+1,20 ƃ)', '+0,4% (+0,30 ƃ)', '-1,4% (-1,07 ƃ)', '-2,5% (-1,87 ƃ)', '+2,1% (+1,59 ƃ)'],
      products: [
        ['bean', 'Картофель, кг', 1.06, '+8,16% (+0,08 ƃ)'],
        ['coffee', 'Кофе натуральный, кг', 59.13, '-5,60% (-3,51 ƃ)'],
        ['apple', 'Яблоки импортные, кг', 1.82, '+4,60% (+0,08 ƃ)'],
        ['egg', 'Яйца куриные, 10 шт.', 3.15, '-3,67% (-0,12 ƃ)'],
        ['milk', 'Молоко, л', 2.51, '+2,87% (+0,07 ƃ)']
      ]
    },
    year: {
      date: '2026 год',
      up: 29,
      down: 6,
      regions: [80.19, 76.34, 78.05, 75.15, 76.04, 79.16, 81.54],
      changes: ['+4,2% (+3,23 ƃ)', '+3,6% (+2,65 ƃ)', '+3,8% (+2,86 ƃ)', '-1,3% (-0,99 ƃ)', '+1,2% (+0,90 ƃ)', '+5,6% (+4,20 ƃ)', '+6,1% (+4,69 ƃ)'],
      products: [
        ['coffee', 'Кофе натуральный, кг', 63.45, '+12,50% (+7,05 ƃ)'],
        ['droplet', 'Масло подсолнечное, л', 6.44, '+8,78% (+0,52 ƃ)'],
        ['apple', 'Яблоки импортные, кг', 2.11, '-7,46% (-0,17 ƃ)'],
        ['milk', 'Молоко, л', 2.65, '+6,43% (+0,16 ƃ)'],
        ['egg', 'Яйца куриные, 10 шт.', 3.26, '+5,16% (+0,16 ƃ)'],
        ['wheat', 'Мука пшеничная, кг', 1.83, '-4,69% (-0,09 ƃ)']
      ]
    }
  }

  const basketHistory = {
    2025: [68, 61, 58, 67, 82, 91, 65, 87.6, 74.85, 72.62, 80, 63, 54, 60, 67, 90, 86, 74, 91, 98, 70, 81, 77, 74],
    2026: [87, 63, 58, 75, 66, 34, 55, 77.65, 78.40, 35, 44, 64, 46, 32, 39, 67, 69, 78, 105, 108, 91, 57, 59, 90]
  }

  const dishes = [
    {
      name: 'Драника', image: 'draniki', price: 2.14, percent: '+5,7', amount: '+0,13',
      detailImage: 'draniki2', weights: ['600 г', '100 г', '2 шт.', '100 г', '50 мл', '5 г'],
      previous: 1.98, previousChange: '-0,02',
      ingredients: [
        ['bean', 'Картофель (АГРЕГАЦИЯ)', 0.99, '-2,88% (-0,04 ƃ)'],
        ['sprout', 'Лук (АГРЕГАЦИЯ)', 1.63, '-2,98% (-0,05 ƃ)'],
        ['egg', 'Яйца куриные', 3.82, '+2,69% (+0,10 ƃ)'],
        ['wheat', 'Мука пшеничная', 1.79, '+1,70% (+0,03 ƃ)'],
        ['droplet', 'Масло растительное (без оливкового)', 6.33, '+3,26% (+0,20 ƃ)'],
        ['cylinder', 'Соль пищевая', 0.75, '+1,35% (+0,01 ƃ)']
      ]
    },
    {
      name: 'Оливье', image: 'olivie', price: 14.73, percent: '+4,4', amount: '+0,62',
      weights: ['400 г', '3 шт.', '150 г', '250 г'],
      previous: 13.55, previousChange: '-0,16',
      ingredients: [
        ['bean', 'Картофель', 0.99, '-2,88% (-0,03 ƃ)'],
        ['egg', 'Яйца куриные', 3.82, '+2,69% (+0,10 ƃ)'],
        ['container', 'Горошек консервированный', 4.65, '+4,49% (+0,20 ƃ)'],
        ['ham', 'Колбаса варёная', 12.36, '+6,46% (+0,75 ƃ)']
      ]
    },
    {
      name: 'Селедки под шубой', image: 'shuba', price: 9.79, percent: '-0,28', amount: '-2,8',
      weights: ['300 г', '200 г', '200 г', '2 шт.'],
      previous: 9.54, previousChange: '-0,12',
      ingredients: [
        ['fish', 'Сельдь солёная', 13.86, '-1,49% (-0,21 ƃ)'],
        ['vegan', 'Свёкла', 1.79, '+1,70% (+0,03 ƃ)'],
        ['bean', 'Картофель', 0.99, '-2,88% (-0,03 ƃ)'],
        ['egg', 'Яйца куриные', 3.82, '+2,69% (+0,10 ƃ)']
      ]
    },
    {
      name: 'Борща', image: 'borshc', price: 9.10, percent: '+2,5', amount: '+2,30',
      weights: ['400 г', '200 г', '200 г', '100 г'],
      previous: 8.76, previousChange: '-0,11',
      ingredients: [
        ['beef', 'Говядина', 19.82, '+3,61% (+0,69 ƃ)'],
        ['vegan', 'Свёкла', 1.79, '+1,70% (+0,03 ƃ)'],
        ['leafy-green', 'Капуста белокочанная', 1.22, '-2,40% (-0,03 ƃ)'],
        ['carrot', 'Морковь', 1.42, '+2,16% (+0,03 ƃ)']
      ]
    }
  ]

  const decimal = value => value.toFixed(2).replace('.', ',')
  const money = value => decimal(value) + ' ƃ'
  const color = change => change.startsWith('-') ? 'color-green' : 'color-red'

  function renderTable(target, products) {
    const body = page.querySelector('[data-products="' + target + '"]')
    body.innerHTML = products.map(([icon, name, price, change], index) => `
      <tr>
        <td>${index + 1}</td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <svg class="bel-product-icon" width="24" height="24" aria-hidden="true">
              <use href="./img/bel-indexes/lucide.svg#${icon}"></use>
            </svg>
            ${name}
          </div>
        </td>
        <td>${change ? decimal(price) : price}</td>
        ${change ? `<td class="${color(change)}">${change}</td>` : ''}
      </tr>`).join('')
  }

  function updateStats(section, data) {
    const stats = section.querySelector('.bel-stats')
    stats.querySelector('[data-value]').textContent = money(data.price)
    const percent = stats.querySelector('[data-change]')
    percent.className = color(data.percent)
    const direction = data.percent.startsWith('-') ? 'down' : 'up'
    percent.innerHTML = `<i class="bi bi-arrow-${direction}-short"></i>${data.percent}%`
    const amount = stats.querySelector('b')
    amount.className = color(data.percent) + ' fs-16'
    amount.textContent = data.amount + ' ƃ'
    stats.querySelector('p').textContent = 'Данные за период: ' + data.date
  }

  function initDishes(cards) {
    // В каталоге тестовый набор повторяется во втором ряду, как в макете.
    const catalog = page.classList.contains('bel-service') ? [...dishes, ...dishes] : dishes
    catalog.forEach(dish => {
      const title = `Индекс «${dish.name}»`
      const card = document.createElement('a')
      card.className = 'bel-card'
      card.href = 'bel-index.html?dish=' + dish.image
      card.innerHTML = `
        <img src="./img/bel-indexes/${dish.image}.png" loading="lazy" width="453" height="240" alt="">
        <span class="bel-title">${title}</span>
        <strong class="fs-28 color-nav-black">${money(dish.price)}</strong>
        <b class="fs-16 ${color(dish.percent)}">${dish.percent}% (${dish.amount} ƃ)</b>
        Данные за период: ${periods.week.date}`
      cards.append(card)
    })
  }

  function initDetail(section, dish) {
    const title = 'Индекс ' + dish.name
    const label = `Индекс «${dish.name}»`
    document.title = title
    document.querySelector('.breadcrumb [aria-current="page"]').textContent = title
    section.querySelector('[data-index-heading]').textContent = title
    section.querySelector('img').src = './img/bel-indexes/' + (dish.detailImage || dish.image) + '.png'
    section.querySelector('.bel-stats span').textContent = label
    page.querySelector('[data-reason]').textContent = 'Почему изменился индекс «' + dish.name + '»'
    page.querySelector('#regions [data-map-heading]').textContent = label + ' по стране'
    updateStats(section, { ...dish, date: periods.week.date })
    renderTable('dish', dish.ingredients)
    renderTable('recipe', dish.ingredients.map(([icon, name], index) => [
      icon, name.split(' (')[0], dish.weights[index]
    ]))
  }

  function renderPrices(data) {
    const prices = page.querySelector('#prices')
    prices.querySelector('[data-date]').textContent = 'Данные за период: ' + data.date
    prices.querySelector('[data-up]').textContent = data.up
    prices.querySelector('[data-down]').textContent = data.down
    prices.querySelector('.bel-scroll').scrollTop = 0
    renderTable('prices', data.products)
  }

  // Демо-данные для карты и графика блюда.
  function dishRegions(dish) {
    const snapshots = {}
    const prices = {
      week: [0.97, 1.03, 1.01, 0.96, 0.95, 1.05, 1],
      month: [1, 0.98, 1.03, 0.93, 1.04, 1.01, 1.02],
      year: [1.06, 1.01, 0.96, 1.03, 1, 0.94, 1.08]
    }
    for (const [period, factors] of Object.entries(prices)) {
      const changes = periods[period].changes.map((change, i) => {
        if (period === 'week' && i === factors.length - 1) return `${dish.percent}% (${dish.amount} ƃ)`
        const percent = change.split('%')[0]
        const amount = dish.price * Number(percent.replace(',', '.')) / 100
        return `${percent}% (${amount > 0 ? '+' : ''}${money(amount)})`
      })
      snapshots[period] = { regions: factors.map(factor => factor * dish.price), changes }
    }
    return snapshots
  }

  function dishHistory(summaries) {
    const history = {}
    for (const year of [2025, 2026]) {
      const { price, amount } = summaries[year]
      history[year] = basketHistory[year].map(value => +(value * price / 78.4).toFixed(2))
      history[year][7] = price - Number(amount.replace(',', '.'))
      history[year][8] = price
    }
    return history
  }

  function initMap(dish) {
    const map = page.querySelector('.bel-map')
    const tooltip = map.querySelector('.bel-tooltip')
    const regions = map.querySelectorAll('[data-region]')
    const palette = ['#d29554', '#dbad7e', '#e4c5a6', '#ead3bc', '#eee0d2', '#f5ede6']

    const label = dish ? `Индекс «${dish.name}»` : 'Стоимость базовой корзины'
    const mapData = dish ? dishRegions(dish) : periods

    function renderMap(data) {
      tooltip.hidden = true
      const sorted = [...data.regions].sort((a, b) => b - a)
      regions.forEach((region, index) => {
        const price = data.regions[index]
        const rank = sorted.indexOf(price)
        region.setAttribute('fill', palette[Math.round(rank * (palette.length - 1) / (sorted.length - 1))])
        region.setAttribute('aria-label', [region.dataset.region, money(price), data.changes[index]].join(', '))
      })
    }

    function showRegion(region, index) {
      const period = page.querySelector('#regions [aria-pressed="true"]').dataset.period
      const data = mapData[period]
      const change = data.changes[index]
      tooltip.innerHTML = `<b>${region.dataset.region}</b>${label}:  ${money(data.regions[index])}
        <br>Динамика:  <strong class="${color(change)}">${change}</strong>`
      tooltip.hidden = false
      const bounds = map.getBoundingClientRect()
      const area = region.getBoundingClientRect()
      const x = area.left - bounds.left + area.width / 2
      const y = area.top - bounds.top + area.height / 2
      tooltip.style.setProperty('--region-x', (100 * x / bounds.width) + '%')
      tooltip.style.top = (y > tooltip.offsetHeight ? y - tooltip.offsetHeight : y + 8) + 'px'
    }

    regions.forEach((region, index) => {
      const show = () => showRegion(region, index)
      const hide = () => { tooltip.hidden = true }
      region.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'touch') show()
      })
      region.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse') hide()
      })
      region.addEventListener('click', show)
      region.addEventListener('focus', show)
      region.addEventListener('blur', hide)
      region.addEventListener('keydown', event => {
        if (event.key === 'Escape') hide()
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          show()
        }
      })
    })

    window.addEventListener('resize', () => { tooltip.hidden = true })

    document.addEventListener('pointerdown', event => {
      if (!map.contains(event.target)) tooltip.hidden = true
    })

    initPeriod('#regions', renderMap, mapData)
  }

  function initPeriod(selector, render, data = periods) {
    const buttons = page.querySelectorAll(selector + ' [data-period]')
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
        render(data[button.dataset.period])
      })
    })
    render(data.week)
  }

  function initChart(section, dish) {
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
    const labels = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']
    const summaries = dish ? {
      2025: { price: dish.previous, percent: '-1,2', amount: dish.previousChange, date: '1–7 мая 2025 года' },
      2026: { ...dish, date: periods.week.date }
    } : {
      2025: { price: 74.85, percent: '-0,99', amount: '-0,75', date: '1–7 мая 2025 года' },
      2026: { price: 78.40, percent: '+0,97', amount: '+0,75', date: periods.week.date }
    }
    const history = dish ? dishHistory(summaries) : basketHistory
    let year = section.querySelector('input:checked').value
    const canvas = section.querySelector('canvas')
    const chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels.flatMap(month => [month, '']),
        datasets: [{
          data: history[year],
          borderColor: getComputedStyle(page).getPropertyValue('--color-gold'),
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        animation: false,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              maxRotation: 0,
              autoSkip: false,
              callback: (_, index) => {
                const width = canvas.parentElement.clientWidth
                if (index % 2 || (width < 370 && index % 4)) return ''
                const month = labels[index / 2]
                return width < 720 ? month.slice(0, 3) : month
              }
            }
          },
          y: {
            min: 0, max: dish ? undefined : 200,
            ticks: { stepSize: dish ? undefined : 50, maxTicksLimit: 6, callback: value => String(value).replace('.', ',') + ' ƃ' },
            border: { dash: [2, 2] }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: ([point]) => {
                const index = point.dataIndex
                return (index % 2 ? '15–21 ' : '1–7 ') + months[Math.floor(index / 2)] + ' ' + year + ' года'
              },
              label: point => 'Стоимость: ' + money(point.raw),
              afterLabel: point => {
                const previous = history[year][point.dataIndex - 1]
                if (!previous) return ''
                const diff = point.raw - previous
                const sign = diff > 0 ? '+' : ''
                return 'Динамика: ' + sign + (100 * diff / previous).toFixed(2).replace('.', ',') + '% (' + sign + money(diff) + ')'
              }
            }
          }
        }
      }
    })

    section.querySelector('.bel-years').addEventListener('change', event => {
      year = event.target.value
      updateStats(section, summaries[year])
      chart.data.datasets[0].data = history[year]
      chart.update()
    })
  }

  const cards = page.querySelector('[data-dishes]')
  if (cards) initDishes(cards)

  const detail = page.querySelector('#dish')
  const slug = new URLSearchParams(location.search).get('dish')
  const dish = detail ? dishes.find(item => item.image === slug) || dishes[0] : null
  if (detail) initDetail(detail, dish)
  if (page.querySelector('#regions')) initMap(dish)
  if (page.querySelector('#prices')) initPeriod('#prices', renderPrices)

  const chartSection = detail || page.querySelector('#basket')
  if (window.Chart && chartSection) initChart(chartSection, dish)
  if (window.bootstrap) {
    page.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(button => new bootstrap.Tooltip(button))
  }
})()
