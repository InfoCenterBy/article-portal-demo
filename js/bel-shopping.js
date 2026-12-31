(() => {
  const shop = document.querySelector('.bel-shop')
  if (!shop) return

  // Цены тестового каталога в копейках: текущая, неделя, месяц и год назад.
  const products = [
    { name: 'Картофель АГРЕГАЦИЯ', unit: 'кг', prices: [190, 195, 175, 149] },
    { name: 'Молоко коровье цельное пастеризованное, ультрапастеризованное, стерилизованное', unit: 'л', prices: [255, 258, 251, 215] },
    { name: 'Хлеб ржано-пшеничный', unit: 'шт.', prices: [418, 420, 398, 330] },
    { name: 'Яйца куриные', unit: '10 шт.', prices: [414, 425, 394, 321] },
    { name: 'Сырок глазированный производства Республики Беларусь', unit: 'шт.', prices: [190, 191, 181, 170] },
    { name: 'Свёкла производства Республики Беларусь', unit: 'кг', prices: [77, 80, 72, 81] },
    { name: 'Яблоки производства Республики Беларусь', unit: 'кг', prices: [190, 198, 185, 140] },
    { name: 'Говядина', unit: 'кг', prices: [3100, 3031, 2990, 2760] },
    { name: 'Кофе натуральный', unit: 'кг', prices: [6064, 5834, 5913, 5600] },
    { name: 'Масло подсолнечное', unit: 'л', prices: [633, 613, 610, 600] },
    { name: 'Мука пшеничная', unit: 'кг', prices: [179, 176, 174, 178] },
    { name: 'Лук репчатый', unit: 'кг', prices: [163, 168, 160, 155] },
    { name: 'Соль пищевая', unit: 'кг', prices: [75, 74, 73, 71] },
    { name: 'Мороженое сливочное', unit: 'кг', prices: [2161, 2081, 2030, 1940] }
  ]

  const regions = [
    ['г. Минск', 'г. Минску', 1],
    ['Брестская область', 'Брестской области', 1.09],
    ['Витебская область', 'Витебской области', 1.06],
    ['Гомельская область', 'Гомельской области', 1.0323],
    ['Гродненская область', 'Гродненской области', 1.08],
    ['Минская область', 'Минской области', 1.07],
    ['Могилевская область', 'Могилевской области', 1.0323]
  ]

  const money = cents => (cents / 100).toFixed(2).replace('.', ',') + ' ƃ'
  const search = shop.querySelector('.bel-search')
  const input = search.querySelector('input')
  const options = search.querySelector('ul')
  const total = shop.querySelector('[data-total]')
  const delta = shop.querySelector('[data-delta]')
  const comparisons = shop.querySelector('[data-comparisons]')
  const message = shop.querySelector('[data-message]')
  const prompt = shop.querySelector('[data-prompt]')
  const items = shop.querySelector('[data-items]')
  const form = shop.querySelector('form')
  const cart = new Map()

  function change(current, previous) {
    const diff = current - previous
    const sign = diff > 0 ? '+' : ''
    const percent = (100 * diff / previous).toFixed(1).replace('.', ',')
    const color = diff > 0 ? 'color-red' : diff < 0 ? 'color-green' : 'color-gray-dark'
    return `<b class="${color}">${sign}${percent}% (${sign}${money(diff)})</b>`
  }

  function comparison(label, price, reference) {
    return `<div class="bel-compare-row">
      <div><p class="fs-14 mb-1">${label}</p>${change(price, reference)}</div>
      <strong>${money(price)}</strong>
    </div>`
  }

  function hideOptions() {
    options.hidden = true
    input.setAttribute('aria-expanded', 'false')
    input.removeAttribute('aria-activedescendant')
  }

  function showOptions() {
    const query = input.value.trim().toLowerCase().replace(/ё/g, 'е')
    options.replaceChildren()
    input.removeAttribute('aria-activedescendant')
    products.forEach((product, index) => {
      if (!product.name.toLowerCase().replace(/ё/g, 'е').includes(query)) return
      const option = document.createElement('li')
      option.id = 'product-' + index
      option.role = 'option'
      option.setAttribute('aria-selected', 'false')
      option.textContent = product.name + ' · ' + (items ? money(product.prices[0]) + '/' : '') + product.unit
      option.addEventListener('mousedown', event => event.preventDefault())
      option.addEventListener('click', () => {
        if (items) {
          input.value = ''
          setQuantity(product, (cart.get(product) || 0) + 1)
        } else {
          input.value = product.name
          input.dispatchEvent(new Event('input', { bubbles: true }))
          form.querySelector('select').focus()
        }
        hideOptions()
      })
      options.append(option)
    })
    if (!options.childElementCount) {
      const empty = document.createElement('li')
      empty.textContent = 'Товары не найдены'
      options.append(empty)
    }
    options.hidden = false
    input.setAttribute('aria-expanded', 'true')
  }

  input.addEventListener('input', () => {
    input.setCustomValidity('')
    showOptions()
  })
  input.addEventListener('focus', showOptions)
  search.addEventListener('focusout', event => {
    if (!search.contains(event.relatedTarget)) hideOptions()
  })
  input.addEventListener('click', () => {
    if (options.hidden) showOptions()
  })
  search.querySelector('button').addEventListener('click', () => {
    input.focus()
    showOptions()
  })
  document.addEventListener('pointerdown', event => {
    if (!search.contains(event.target)) hideOptions()
  })
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      hideOptions()
      return
    }
    if (!['ArrowUp', 'ArrowDown', 'Enter'].includes(event.key)) return
    if (options.hidden) {
      if (event.key === 'Enter' && form) return
      showOptions()
    }
    const choices = [...options.querySelectorAll('[role="option"]')]
    if (!choices.length) {
      if (event.key === 'Enter') event.preventDefault()
      return
    }
    event.preventDefault()
    const active = choices.findIndex(option => option.id === input.getAttribute('aria-activedescendant'))
    if (event.key === 'Enter') {
      choices[Math.max(0, active)].click()
      return
    }
    const next = event.key === 'ArrowDown' ? (active + 1) % choices.length : active <= 0 ? choices.length - 1 : active - 1
    choices.forEach((option, i) => option.setAttribute('aria-selected', i === next))
    input.setAttribute('aria-activedescendant', choices[next].id)
    choices[next].scrollIntoView({ block: 'nearest' })
  })

  function renderTotals() {
    const empty = cart.size === 0
    shop.querySelector('[data-empty]').hidden = !empty
    document.querySelector('[data-clear]').hidden = empty
    prompt.hidden = !empty
    message.hidden = delta.hidden = empty
    const sums = [0, 0, 0, 0]
    cart.forEach((qty, product) => {
      product.prices.forEach((price, i) => { sums[i] += price * qty })
    })
    const [current, week, month, year] = sums
    total.textContent = money(current)
    comparisons.replaceChildren()
    if (empty) return
    delta.innerHTML = change(current, week)
    comparisons.innerHTML = comparison('На прошлой неделе (1–7 декабря)', week, current)
      + comparison('В прошлом месяце (ноябре)', month, current)
      + comparison('В прошлом году', year, current)
    const trend = current > month ? 'подорожала' : 'подешевела'
    const percent = (100 * Math.abs(current - month) / month).toFixed(1).replace('.', ',')
    message.textContent = 'Ваша корзина стоит ' + money(current) + '. ' + (current === month
      ? 'За месяц стоимость не изменилась.'
      : `За месяц она ${trend} на ${percent}% (${money(Math.abs(current - month))}).`)
  }

  function createItem(product) {
    const item = document.createElement('li')
    item.dataset.id = products.indexOf(product)
    item.innerHTML = `
      <span class="bel-letter">${product.name[0]}</span>
      <div class="bel-item-name"><b>${product.name}</b>
        <p class="fs-14 color-gray-dark mt-1">${money(product.prices[0])}/${product.unit}</p>
      </div>
      <div class="bel-counter">
        <button type="button" class="bi bi-dash-lg" aria-label="Уменьшить количество"></button>
        <input type="number" min="1" max="999" aria-label="Количество: ${product.name}">
        <button type="button" class="bi bi-plus-lg" aria-label="Увеличить количество"></button>
      </div>
      <strong></strong>
      <button type="button" class="bi bi-x-lg" aria-label="Удалить: ${product.name}"></button>`
    item.querySelector('.bi-dash-lg').onclick = () => setQuantity(product, cart.get(product) - 1)
    item.querySelector('.bi-plus-lg').onclick = () => setQuantity(product, cart.get(product) + 1)
    item.querySelector('.bi-x-lg').onclick = () => setQuantity(product, 0)
    item.querySelector('input').addEventListener('input', event => {
      if (event.target.validity.valid && event.target.value) setQuantity(product, event.target.valueAsNumber)
    })
    item.querySelector('input').onchange = event => {
      const n = event.target.valueAsNumber
      setQuantity(product, Number.isInteger(n) && n > 0 ? n : cart.get(product))
    }
    items.append(item)
    return item
  }

  function setQuantity(product, quantity) {
    const row = items.querySelector('[data-id="' + products.indexOf(product) + '"]')
    if (quantity === 0) {
      cart.delete(product)
      row.remove()
      input.focus()
      hideOptions()
    } else {
      const qty = Math.min(999, quantity)
      cart.set(product, qty)
      const item = row || createItem(product)
      item.querySelector('input').value = qty
      item.querySelector('.bi-dash-lg').disabled = qty === 1
      item.querySelector('.bi-plus-lg').disabled = qty === 999
      item.querySelector('strong').textContent = money(qty * product.prices[0])
    }
    renderTotals()
  }

  function initPrice() {
    const region = form.querySelector('select')
    const cost = form.querySelector('#cost')
    const result = shop.querySelector('[data-result]')
    const average = shop.querySelector('[data-average]')
    const label = shop.querySelector('[data-average-label]')
    const defaultLabel = label.textContent
    regions.forEach(([name], index) => region.add(new Option(name, index)))

    function resetComparison() {
      result.hidden = delta.hidden = true
      prompt.hidden = false
      total.textContent = average.textContent = money(0)
      label.textContent = defaultLabel
    }
    form.addEventListener('input', event => {
      event.target.setCustomValidity('')
      resetComparison()
    })
    form.addEventListener('submit', event => {
      event.preventDefault()
      const product = products.find(item => item.name.toLowerCase() === input.value.trim().toLowerCase())
      const price = Math.round(Number(cost.value.replace(',', '.')) * 100)
      if (!product) {
        input.setCustomValidity('Выберите товар из списка')
        input.reportValidity()
        return
      }
      if (!Number.isSafeInteger(price) || price <= 0) {
        cost.setCustomValidity('Укажите цену больше нуля')
        cost.reportValidity()
        return
      }
      hideOptions()
      const prices = regions.map(([name, location, factor]) => ({
        name, location, value: Math.round(product.prices[0] * factor)
      }))
      const selected = prices[region.value]
      const diff = price - selected.value
      total.textContent = money(price)
      average.textContent = money(selected.value)
      label.textContent = 'Средняя цена по ' + selected.location
      const relative = diff > 0 ? 'дороже' : diff < 0 ? 'дешевле' : 'на уровне'
      delta.innerHTML = change(price, selected.value) + ' ' + relative + ' средней цены по ' + selected.location
      message.textContent = diff === 0 ? 'Ваша цена совпадает со средней ценой по ' + selected.location + '.'
        : `Ваша цена на ${money(Math.abs(diff))} ${diff > 0 ? 'выше' : 'ниже'} средней цены по ${selected.location}.`
      const lower = prices.filter(item => item.value < price).sort((a, b) => a.value - b.value)
      comparisons.innerHTML = lower.map(item => comparison(item.name, item.value, price)).join('') || '<p class="mt-3">В других регионах более низких цен нет.</p>'
      prompt.hidden = true
      result.hidden = delta.hidden = false
    })
  }

  if (items) {
    document.querySelector('[data-clear]').addEventListener('click', () => {
      cart.clear()
      items.replaceChildren()
      renderTotals()
    })
  } else {
    initPrice()
  }

  if (window.bootstrap) {
    document.querySelectorAll('.bel-service [data-bs-toggle="tooltip"]').forEach(button => new bootstrap.Tooltip(button))
  }
})()
